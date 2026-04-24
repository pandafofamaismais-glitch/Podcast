import { createServer } from "http";
import { URL } from "url";
import { serviceListEpisodes } from "./services/list-episodes-service";
import { serviceFilterEpisodes } from "./services/filter-episodes-service";

const server = createServer(async (req, res) => {
  const url = new URL(req.url || "", `http://${req.headers.host}`);

  // /list
  if (req.method === "GET" && url.pathname === "/list") {
    const response = await serviceListEpisodes();

    res.writeHead(response.statusCode, {
      "Content-Type": "application/json",
    });

    res.end(JSON.stringify(response.body));
    return;
  }

  // /episode
  if (req.method === "GET" && url.pathname === "/episode") {
    const name = url.searchParams.get("podcastName") || "";
    const response = await serviceFilterEpisodes(name);

    res.writeHead(response.statusCode, {
      "Content-Type": "application/json",
    });

    res.end(JSON.stringify(response.body));
    return;
  }

  res.writeHead(404);
  res.end("Not Found");
});

server.listen(3333, () => {
  console.log("servidor iniciado na porta 3333");
});
