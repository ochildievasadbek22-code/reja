const http = require("http");
const mongodb = require("mongodb");

const connectionString =
  "mongodb+srv://Rudy:8f7RK7HVIfCroOv1@cluster0.6yon2oj.mongodb.net/Rudy";

mongodb.connect(
  connectionString,
  { useUnifiedTopology: true },
  (err, client) => {
    if (err) {
      console.log("Error MongoDB connection: stop building backend server");
    } else {
      console.log("MongoDB connection succeed");
      module.exports = client;

      const app = require("./app");
      const server = http.createServer(app);
      let PORT = process.env.PORT || 3009;
      server.listen(PORT, function () {
        console.log(
          `The server is running successfully on http://localhost:${PORT}, http://localhost:${PORT}`
        );
      });
    }
  },
);
