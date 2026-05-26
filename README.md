# Targilon7
https://github.com/Shalev-Avraham/Targilon7.git
Explanations:
q1:
Synchronous Execution: console.log(1) and console.log(4) are synchronous operations. They are placed directly to the Call Stack and execute immediately.
Macrotask Queue: The setTimeout callback (console.log(2)) is an asynchronous macrotask. Even with a delay of 0ms, its going to the Macrotask queue and will have to wait now.
Microtask Queue: The Promise.resolve().then() callback (console.log(3)) is an asynchronous microtask and is placed into the Microtask Queue.
Event Loop Resolution: Once the Call Stack is empty after printing 1 and 4, the Event Loop prioritizes the Microtask Queue over the Macrotask Queue. that is the reason why the promise printing 3 before, and only then the event loop process the macrotask queue, executing the timer (printing 2).

q2:
The setTimeout (printing 1) is registered in the Macrotask queue.

The outer Promise callback is sent to the Microtask queue and executes immediately because microtasks have higher priority.
Inside this Promise:
console.log(2) runs synchronously.
The setTimeout (printing 3) is sent to the Macrotask queue, behind  1 which is already waiting there.
Promise (printing 4) is sent to the Microtask queue.
Before checking any macrotasks, the Event Loop must completely empty the Microtask Queue. it run the promise and prints 4.
now the microtask queue is clear, the Event Loop processes the Macrotask Queue we print 1 and then 3.

q3:
console.log(1) executes synchronously.
The code encounters await Promise.resolve(). The await keyword pause the execution of the script.
Once the microtask executes, the script resumes right where it left off, printing 2.
The second await Promise.resolve() pauses execution again, pushing the rest of the script to the Microtask Queue. When it resumes, it synchronously prints 3 and 4.
The demo() function is called. Since it is an empty async func, it returns a resolved Promise without any internal awaits, so execution continues immediately to the final line.
console.log(5) runs synchronously.

q4:
We start with the synchronous code: console.log(4).
The script encounters await level3(), enters the level3 function, and prints 1.
Inside level3, new Promise((resolve, reject) => { ... }). the executor function inside a Promise constructor runs synchronously. Therefore, console.log(2) runs immediately, followed by resolve(), and then console.log(3).
The await keyword now pauses the execution of level3 (and consequently the main flow waiting) until the microtask thread cycles.
Once the main flow resumes, console.log(5) and console.log(6) are executed synchronously.
await level2() causes a brief microtask pause for the empty async function, after which console.log(7) is printed.
Finally, level1() is called asynchronously, but since it is not awaited and contains no code, the script terminates.

q5:
Same as q4: console.log(4) runs, level3() is awaited, printing 1, 2, and 3 synchronously inside the Promise constructor executor, followed by console.log(5) and console.log(6).
The difference from q4 is in the call to level2(). Here, it is called without the await.
Because it is not awaited, level2() executes and instantly returns a resolved Promise, but the main execution thread does not yield control to the Microtask Queue.
Instead, the script immediately and synchronously proceeds to the next line, printing console.log(7) in the exact same event loop tick as 6. While the printed characters match q4, the underlying mechanism here is synchronous.
