/*🔹 8. Sequential Execution (Without async/await)
✅ Scenario 8: Run promises one by one
*/

class Mypromise
{
   constructor(executor);
   this.success=null;
   const resolve=(value)=>
   {
      this.success && this.success(value);
   };
   excutore(resolve);
then(cb)
{
    this.success=cb;
}
}
