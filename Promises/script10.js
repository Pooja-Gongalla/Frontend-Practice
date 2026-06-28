const loggerFunc=()=>
{
    console.log("Throttled Error");
}
const Throtllingex10 = (fn, limit) => {
    let flag = true;
    return function () {
        let args = arguments;
        let context = this;
        if (flag) {


            fn.apply(context, args);
            flag=false;
            setTimeout(() => {
                flag = true;
            }, limit);
        }
    }
}
const Betterfun = Throtllingex10(loggerFunc, 5000);
