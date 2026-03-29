const { exec } = require("child_process");

const runCode = (code, input) => {
  return new Promise((resolve, reject) => {
    exec(`echo "${code}"`, (error, stdout, stderr) => {
      if (error) return reject(error);
      if (stderr) return reject(stderr);
      resolve(stdout.trim());
    });
  });
};

module.exports = runCode;