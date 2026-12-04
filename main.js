import createScoreModule from "./score.mjs";

async function start() {
    const wasm = await createScoreModule();

    const scores = [5, 4, 6, 4];

    const ptr = wasm._malloc(scores.length * 4);

    try {
        wasm.HEAP32.set(scores, ptr / 4);

        const total = wasm._sum_scores(
            ptr, scores.length
        );

        document.getElementById("score-area")
            .textContent = `合計打数：${total}打`;
    } finally {
        wasm._free(ptr);
    }
}

start();