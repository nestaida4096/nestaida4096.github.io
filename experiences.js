(() => {
  "use strict";

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Packwiz demonstration: an in-memory model, deliberately not connected to
  // the browser's filesystem, persistent storage, GitHub, or external APIs.
  const modList = document.getElementById("mod-list");
  if (modList) {
    const initialMods = [
      { id: "sodium", name: "Sodium", version: "0.5.8", latest: "0.5.11", file: "sodium-0.5.8.jar" },
      { id: "lithium", name: "Lithium", version: "0.12.1", latest: "0.12.1", file: "lithium-0.12.1.jar" },
      { id: "modmenu", name: "Mod Menu", version: "9.0.0", latest: "9.2.0", file: "modmenu-9.0.0.jar" }
    ];
    const catalog = [
      { id: "ferritecore", name: "FerriteCore", version: "6.0.1", file: "ferritecore-6.0.1.jar" },
      { id: "entityculling", name: "Entity Culling", version: "1.6.2", file: "entityculling-1.6.2.jar" },
      { id: "indium", name: "Indium", version: "1.0.30", file: "indium-1.0.30.jar" }
    ];
    const fileTemplates = {
      "README.md": "# Sample Modpack\n\nFictional sample data for the portfolio sandbox.\n\nAll changes exist only in temporary browser memory.\n",
      "pack.toml": 'name = "sample-modpack"\nauthor = "demo"\nversion = "1.0.0"\npack-format = "packwiz:1.1.0"\n\n[index]\nfile = "index.toml"\nhash-format = "sha256"\nhash = "' + "0".repeat(64) + '"\n\n[versions]\nminecraft = "1.20.1"\nfabric = "0.15.11"\n',
      "index.toml": ""
    };
    let mods = initialMods.map((mod) => ({ ...mod }));
    let selectedFile = "pack.toml";
    const search = document.getElementById("mod-search");
    const preview = document.getElementById("file-preview");
    const previewName = document.getElementById("preview-name");
    const count = document.getElementById("mod-count");
    const log = document.getElementById("change-log");
    const addButton = document.getElementById("add-mod");

    const writeLog = (message) => {
      log.textContent = "";
      const strong = document.createElement("strong");
      strong.textContent = "操作ログ：";
      log.append(strong, document.createTextNode(" " + message));
    };

    const makeIndex = () => [
      'hash-format = "sha256"',
      ...mods.map((mod) =>
        '[[files]]\nfile = "mods/' + mod.id + '.pw.toml"\nhash = "' + "0".repeat(64) + '"\nmetafile = true'
      )
    ].join("\n\n");

    const renderPreview = () => {
      let text = fileTemplates[selectedFile] || "";
      if (selectedFile === "index.toml") text = makeIndex();
      if (selectedFile === ".pw.toml") {
        const mod = mods[0];
        text = mod
          ? 'name = "' + mod.name + '"\nfilename = "' + mod.file + '"\nside = "both"\n\n[download]\nurl = "https://example.invalid/' + mod.id + '.jar"\nhash-format = "sha256"\nhash = "' + "0".repeat(64) + '"\n'
          : "# No sample mod metadata is currently available.\n";
      }
      preview.textContent = text;
      previewName.textContent = selectedFile === ".pw.toml"
        ? (mods[0] ? "mods/" + mods[0].id + ".pw.toml" : "mods/*.pw.toml")
        : selectedFile;
      document.querySelectorAll("[data-file]").forEach((button) => {
        if (button.dataset.file === selectedFile) button.setAttribute("aria-current", "true");
        else button.removeAttribute("aria-current");
      });
    };

    const renderMods = () => {
      const query = (search.value || "").trim().toLowerCase();
      const visibleMods = mods.filter((mod) => mod.name.toLowerCase().includes(query));
      modList.replaceChildren();
      count.textContent = mods.length + (mods.length === 1 ? " MOD" : " MODS");
      visibleMods.forEach((mod) => {
        const row = document.createElement("div");
        row.className = "mod-row";
        const info = document.createElement("div");
        const name = document.createElement("strong");
        name.textContent = mod.name;
        const version = document.createElement("small");
        version.textContent = "Version " + mod.version + " · " + mod.file;
        info.append(name, version);
        const actions = document.createElement("div");
        actions.className = "mod-row-actions";
        if (mod.latest && mod.latest !== mod.version) {
          const update = document.createElement("button");
          update.type = "button";
          update.className = "experience-button secondary";
          update.textContent = "更新 " + mod.latest;
          update.setAttribute("aria-label", mod.name + "を" + mod.latest + "へ更新");
          update.addEventListener("click", () => {
            const before = mod.version;
            mod.version = mod.latest;
            mod.file = mod.id + "-" + mod.version + ".jar";
            renderMods();
            renderPreview();
            writeLog(mod.name + " を " + before + " から " + mod.version + " に更新しました（仮想データ）。");
          });
          actions.append(update);
        }
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "experience-button secondary";
        remove.textContent = "削除";
        remove.setAttribute("aria-label", mod.name + "を削除");
        remove.addEventListener("click", () => {
          mods = mods.filter((item) => item.id !== mod.id);
          renderMods();
          renderPreview();
          writeLog(mod.name + " を仮想Modパックから削除しました。");
        });
        actions.append(remove);
        row.append(info, actions);
        modList.append(row);
      });
      if (!visibleMods.length) {
        const empty = document.createElement("p");
        empty.className = "experience-note";
        empty.textContent = "一致するModはありません。";
        modList.append(empty);
      }
      addButton.disabled = catalog.every((item) => mods.some((mod) => mod.id === item.id));
    };

    document.querySelectorAll("[data-file]").forEach((button) => {
      button.addEventListener("click", () => {
        selectedFile = button.dataset.file;
        renderPreview();
      });
    });
    search.addEventListener("input", renderMods);
    addButton.addEventListener("click", () => {
      const next = catalog.find((item) => !mods.some((mod) => mod.id === item.id));
      if (!next) return;
      mods.push({ ...next, latest: next.version });
      renderMods();
      renderPreview();
      writeLog(next.name + " を仮想Modパックに追加しました。");
    });
    document.getElementById("reset-pack").addEventListener("click", () => {
      mods = initialMods.map((mod) => ({ ...mod }));
      search.value = "";
      selectedFile = "pack.toml";
      renderMods();
      renderPreview();
      writeLog("サンプルの初期状態に戻しました。");
    });

    renderMods();
    renderPreview();
  }

  // UI Interaction Lab controls.
  const dropdownToggle = document.getElementById("dropdown-toggle");
  const dropdownMenu = document.getElementById("dropdown-menu");
  if (dropdownToggle && dropdownMenu) {
    const status = document.getElementById("dropdown-status");
    const closeMenu = () => {
      dropdownMenu.hidden = true;
      dropdownToggle.setAttribute("aria-expanded", "false");
    };
    dropdownToggle.addEventListener("click", () => {
      const opening = dropdownMenu.hidden;
      dropdownMenu.hidden = !opening;
      dropdownToggle.setAttribute("aria-expanded", String(opening));
      status.textContent = opening ? "メニューを開きました。Tabキーでも項目を選べます。" : "メニューを閉じました。";
      if (opening) dropdownMenu.querySelector("button")?.focus();
    });
    dropdownMenu.querySelectorAll("[data-menu-choice]").forEach((button) => {
      button.addEventListener("click", () => {
        status.textContent = "選択しました：" + button.dataset.menuChoice;
        closeMenu();
        dropdownToggle.focus();
      });
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !dropdownMenu.hidden) {
        closeMenu();
        dropdownToggle.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (!dropdownMenu.hidden && !event.target.closest(".dropdown-stage")) closeMenu();
    });
  }

  const focusAction = document.getElementById("focus-action");
  if (focusAction) {
    focusAction.addEventListener("click", () => {
      const input = document.getElementById("focus-input");
      input.focus();
      document.getElementById("focus-status").textContent = "入力欄にフォーカスしました。";
    });
  }

  const motionToggle = document.getElementById("motion-toggle");
  const motionDemo = document.getElementById("motion-demo");
  if (motionToggle && motionDemo) {
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      motionDemo.classList.add("is-paused");
      motionToggle.disabled = true;
      motionToggle.textContent = "OS設定により動きを抑制中";
      motionToggle.setAttribute("aria-pressed", "true");
    } else {
      motionToggle.addEventListener("click", () => {
        const paused = motionDemo.classList.toggle("is-paused");
        motionToggle.setAttribute("aria-pressed", String(paused));
        motionToggle.textContent = paused ? "アニメーションを再開" : "アニメーションを一時停止";
      });
    }
  }
})();