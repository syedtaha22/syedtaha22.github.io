// A random line for the 404 page, picked each time the page is shown.
(() => {
  const MESSAGES = [
    "Segmentation fault. The page, not me.",
    "This page was optimized away by the compiler.",
    "I searched every node to depth 20 and found nothing.",
    "This page took a vacation and left no forwarding address.",
    "Undefined behavior: the page may have been eaten by a demon.",
    "git blame says this page never existed.",
    "The page is in another castle. I checked. It is not there either.",
    "Stalemate: no legal move leads to this page.",
    "The pipeline stalled. This page never made it out of fetch.",
    "Out of bounds: that address is past the end of the array.",
    "This URL returned null, which is technically an answer.",
    "Cache miss, and main memory is empty too.",
    "The gradient vanished before it reached this page.",
    "I trained a model to find this page. It confidently hallucinated another one.",
    "Even RISC-V has no instruction for fetching this page.",
    "Page fault: not in memory, and not on disk either.",
    "Zugzwang: every move from here improves your position. Try the home page.",
    "Checkmate. The link was captured en passant.",
    "It works on my machine. This page is not on my machine.",
    "I rebuilt the site from scratch and this page still did not appear.",
    "Not all who wander are lost. You, however, are lost.",
    "Deadlock: the page and the server are each waiting for the other.",
    "A polite segmentation fault, but a segmentation fault all the same.",
    "The page you want exists in a parallel branch that never got merged.",
    "Eval: +0.00. The position is equal, and the page is still missing.",
  ];

  const line = document.querySelector(".not-found-message");
  line.textContent = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
  line.style.visibility = "visible";
})();
