function createHandler(id) {
  return function () {
    console.log(id);
  };
}

for (let i = 0; i < 10000; i++) {
  const handler = createHandler(i);
}

/*
  https://chatgpt.com/c/69ad52aa-e4ec-8324-b2b2-30a31dc3cfff
*/