import "dotenv/config"
import http from "node:http"
import { createApplication} from "./src/index.js"
import { connectToMongoDBAtlas } from "./config/db.js"

const PORT = process.env.PORT || 3004

async function main() {
    const server = http.createServer(createApplication())

    await connectToMongoDBAtlas()

    server.listen(PORT, () => {
        console.log(`Server is listening on PORT: ${PORT}`);
        
    })
}

main().catch((e) => {
    console.log(`Issue Occured While Creating Server. ${e}`);
    process.exit(1)
})