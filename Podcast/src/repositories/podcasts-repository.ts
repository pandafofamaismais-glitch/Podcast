export const repositoryPodcast = async (name?: string) => {
  const data = [
    {
      podcastName: "flow",
      episode: "CBUM - Flow #319",
      videoId: "pQSuQmUfS30",
      cover: "https://i.ytimg.com/vi/pQSuQmUfS30/maxresdefault.jpg",
      link: "https://www.youtube.com/watch?v=pQSuQmUfS30",
      categories: ["saúde", "esporte"]
    },
    {
      podcastName: "flow",
      episode: "Rubens Barrichello",
      videoId: "xxxx",
      cover: "",
      link: "",
      categories: ["corrida"]
    },

    {
      podcastName: "inteligencia ltda",
      episode: "Ciência e curiosidades",
      videoId: "abc123",
      cover: "https://i.ytimg.com/vi/abc123/maxresdefault.jpg",
      link: "https://www.youtube.com/watch?v=abc123",
      categories: ["educação", "curiosidade"]
    },

    {
      podcastName: "podpah",
      episode: "Convidado especial",
      videoId: "xyz789",
      cover: "https://i.ytimg.com/vi/xyz789/maxresdefault.jpg",
      link: "https://www.youtube.com/watch?v=xyz789",
      categories: ["humor", "entretenimento"]
    }
  ];

 if (name) {
  return data.filter(p =>
    p.podcastName.toLowerCase() === name.toLowerCase()
  );
}

return data;
};
