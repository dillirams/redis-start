import { createClient } from "redis";

async function main(){
  const client = createClient();
  client.on("error", (err) => console.log("Redis Client Error", err));
  await client.connect();

  const res = await client.xAdd(
    'betterupTime:website', '*', {
        "url": "dillaxadhi.com",
        "createdAt": "10am",
        "createdBy": "dillram"
    }
  );

  console.log(res)
  await client.set("key", "value");
  const value = await client.get("key");
  await client.destroy();
}

main();