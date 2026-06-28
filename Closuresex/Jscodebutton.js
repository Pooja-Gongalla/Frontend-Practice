<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width">
  <title>JS Bin</title>
 <button data-id="1">Button 1</button>
<button data-id="2">Button 2</button>
<button data-id="3">Button 3</button>
<button data-id="4">Button 4</button>
<button data-id="5">Button 5</button>

<div id="content"></div>

<script>
  const buttons = document.querySelectorAll("button");
  const contentDiv = document.getElementById("content");

  const data = {
    1: "Content for Button 1",
    2: "Content for Button 2",
    3: "Content for Button 3",
    4: "Content for Button 4",
    5: "Content for Button 5"
  };

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const id = button.getAttribute("data-id");
      contentDiv.innerHTML = data[id];
    });
  });
</script>




</head>
<body>

</body>
</html>