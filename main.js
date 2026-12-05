
import createScoreModule from "./score.mjs";

async function start() {
    const wasm = await createScoreModule();
    const scoreArea = document.getElementById("score-area");

    // 18ホール分の入力欄を作る
    for (let i = 1; i <= 18; i++) {
        scoreArea.innerHTML += `
            <div>
                ${i}番ホール
                <input type="number"
                       class="score"
                       min="1"
                       value="4">
            </div>
        `;
    }

    // 計算ボタンと結果表示欄
    scoreArea.innerHTML += `
        <button id="calculate">合計を計算</button>
        <p id="result"></p>
    `;

    document.getElementById("calculate")
        .addEventListener("click", () => {

        const inputs = [...document.querySelectorAll(".score")];

        const scores = inputs.map(
            input => Number(input.value)
        );

        if (scores.some(s => !Number.isInteger(s) || s < 1 || s > 1000)) {
            document.getElementById("result").textContent =
                "正しい打数を入力してください";
            return;
        }

        const ptr = wasm._malloc(scores.length * 4);

        try {
            wasm.HEAP32.set(scores, ptr / 4);

            const total = wasm._sum_scores(
                ptr, scores.length
            );

            document.getElementById("result").textContent =
                `合計打数：${total}打`;
        } finally {
            wasm._free(ptr);
        }
    });
}

start();
