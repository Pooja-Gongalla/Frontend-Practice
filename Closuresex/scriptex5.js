function a() {
    for (var i = 0; i < 3; i++) {
        setTimeout(function log() {
            console.log(i);
        }, i * 1000);
    }
}

a();
/*https://chatgpt.com/c/6925e8d9-d698-8321-8e0a-a7cbdbcb6334
*/