export const posts = [
  {
    id: 1,
    userId: 1,
    content: "Just finished my frontend training. Excited to start building projects!",
    image: "https://via.placeholder.com/400x250",
    likes: 15,
    comments: [
      { id: 1, userId: 2, text: "Congrats! Keep going." },
      { id: 2, userId: 3, text: "Proud of you bro 👏" }
    ],
    createdAt: "2025-08-20T10:00:00Z"
  },
  {
    id: 2,
    userId: 2,
    content: "Working on a new UI design today.",
    image: "https://via.placeholder.com/400x250",
    likes: 8,
    comments: [
      { id: 1, userId: 1, text: "Share the preview!" }
    ],
    createdAt: "2025-08-21T14:30:00Z"
  },
  {
    id: 3,
    userId: 3,
    content: "Who’s up for a React coding challenge?",
    image: null,
    likes: 12,
    comments: [],
    createdAt: "2025-08-22T18:45:00Z"
  }
];
