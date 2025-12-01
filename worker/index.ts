import { createClient } from "redis";

async function main(){
  const client = createClient();
  client.on("error", (err) => console.log("Redis Client Error", err));
  await client.connect();


    const res2= await client.xReadGroup(
        'usa', 
        'usa-2', {
            key: "betterupTime:website",
            id: '>'
        },{
            COUNT:5
        }
    )

  console.log(res2[0].messages)
  const value = await client.get("key");
  await client.destroy();
}

main();