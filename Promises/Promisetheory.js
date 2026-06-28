/*
✅ Where Promises are asked in Client Rounds
🔹 1. Real-time Scenario Questions (VERY COMMON)

Clients won’t ask:
❌ “What is a Promise?”

They will ask:
👉 “How did you handle multiple API calls in your project?”
👉 “What happens if one API fails?”
👉 “How do you optimize API calls?”

💡 Example (Client Round Style)

👉 Question:
“In your React project, you have 3 APIs to load dashboard data. How do you handle loading, error, and performance?”

👉 Expected Answer:

Use Promise.all() for parallel calls
Show loader until all resolve
Handle error using try/catch or .catch
Use fallback UI if one fails (Promise.allSettled())
🔹 2. Project-Based Questions (MOST IMPORTANT)

Since you worked on React projects, expect:

👉 “Explain how you handled async operations in your project”

You can say:

✔️ API calls using Promises / async-await
✔️ Loader state handling
✔️ Error handling
✔️ Retry logic (bonus)
✔️ Parallel API calls for performance

💡 Strong Answer Example

“In my project, I handled API calls using async/await (Promises).
For dashboard data, I used Promise.all to fetch multiple APIs in parallel to improve performance.
For error handling, I used try/catch and displayed fallback UI.
In some cases, I used retry logic when APIs failed due to network issues.”

👉 This kind of answer = client will be impressed

🔹 3. Debugging Scenarios

👉 Client may give:

fetchData()
  .then(res => {
    processData(res);
  })
  .then(() => {
    console.log("Done");
  });

👉 Ask:
“Why is processData result not passed?”

👉 Expected:
👉 Because return is missing

🔹 4. Optimization Questions

👉 “Which is better and why?”

Sequential calls ❌
Parallel calls using Promise.all ✅

👉 “When NOT to use Promise.all?”
👉 When APIs depend on each other

🔹 5. Edge Case Thinking (Client Loves This 🔥)

👉 “What if one API fails in Promise.all?”

👉 Answer:

Entire Promise fails
Use Promise.allSettled() if partial data is acceptable
🔹 6. React-Specific Questions (VERY IMPORTANT FOR YOU)

Since you are React dev:

👉 “How do you use Promises in React?”

Expected:

useEffect for API calls
async function inside useEffect
loading + error state
useEffect(() => {
  const fetchData = async () => {
    try {
      const res = await fetch("/api");
      const data = await res.json();
    } catch (err) {
      console.error(err);
    }
  };

  fetchData();
}, []);
🔥 What Client Actually Evaluates

They are NOT checking:
❌ Syntax

They ARE checking:
✔️ Real-world usage
✔️ Performance thinking
✔️ Error handling
✔️ Clean flow
✔️ Decision making (which method to use)

🚀 How You Should Prepare (Very Important)

Since your goal is product-based companies:

Focus on these:

MUST KNOW:
Promise chaining
Promise.all
Promise.allSettled
Error handling
async/await
MUST PRACTICE:
Multiple API calls
Retry logic
Loader handling
Failure scenarios

*/




/*9. Build Your Own Promise (Advanced 🔥)
✅ Scenario 9: Implement basic Promise

👉 Create a mini version:

class MyPromise {
  constructor(executor) {
    this.success = null;

    const resolve = (value) => {
      this.success && this.success(value);
    };

    executor(resolve);
  }

  then(cb) {
    this.success = cb;
  }
}
  */

/*
Scenario 8: Run promises one by one

👉 Input:

const tasks = [
  () => Promise.resolve("Task 1"),
  () => Promise.resolve("Task 2"),
  () => Promise.resolve("Task 3")
];

👉 Expected Output: sequential execution

tasks.reduce((prev, curr) => {
  return prev.then(() => curr().then(res => console.log(res)));
}, Promise.resolve());
*/

/*6. Retry Mechanism (Real Interview Favorite ⭐)
✅ Scenario 6: Retry API 3 times if it fails
function fetchData(retries = 3) {
  return new Promise((resolve, reject) => {
    const success = Math.random() > 0.7;

    if (success) {
      resolve("Data fetched");
    } else {
      if (retries > 0) {
        console.log("Retrying...");
        resolve(fetchData(retries - 1));
      } else {
        reject("Failed after retries");
      }
    }
  });
}

fetchData()
  .then(res => console.log(res))
  .catch(err => console.log(err));
  */