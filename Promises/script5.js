function promiseFor(retries = 3) {
  return new Promise((resolve, reject) => {
    const success = Math.random() > 0.7;

    if (success) {
      resolve("The data is fetched");
    } else {
      if (retries > 0) {
        console.log("Retrying...");
        resolve(promiseFor(retries - 1)); // recursive retry
      } else {
        reject("Failed after retries");
      }
    }
  });
}

promiseFor()
  .then(res => console.log(res))
  .catch(err => console.log(err));

  /*🔹 6. Retry Mechanism (Real Interview Favorite ⭐)
✅ Scenario 6: Retry API 3 times if it fails
*/