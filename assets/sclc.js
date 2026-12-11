(function () {
  "use strict";

  function pointSign(voltage, current) {
    if (!Number.isFinite(voltage) || !Number.isFinite(current) || current === 0) return 0;
    return Math.sign(voltage);
  }

  function isPoint(voltage, current, branch) {
    return pointSign(voltage, current) === (branch === "negative" ? -1 : 1);
  }

  function syncBranchSelection(select, datasets) {
    const automatic = select.options[0];
    if (select.value !== "auto") {
      automatic.textContent = "自动";
      return select.value;
    }

    let positive = 0;
    let negative = 0;
    for (const { x, y } of datasets) {
      x.forEach((voltage, index) => {
        const sign = pointSign(voltage, y[index]);
        if (sign > 0) positive++;
        if (sign < 0) negative++;
      });
    }
    const branch = negative > positive ? "negative" : "positive";
    automatic.textContent = positive || negative ? `自动（${branchLabel(branch)}）` : "自动";
    return branch;
  }

  function branchLabel(branch) {
    return branch === "negative" ? "反向" : "正向";
  }

  window.JVEQESclc = { isPoint, syncBranchSelection, branchLabel };
}());
