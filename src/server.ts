import app from "./app";

const startProject = async () => {
  app.listen(config.port, () => {
    console.log(`Task-Flow-Management Project is runnings on port ${config.port}.`);
  });
};

startProject();