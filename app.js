"use strict";

const storageKey = "nabung-dulu-macbook-v1";
const defaultState = { saved: 0, target: 20_000_000 };
const maxAmount = 999_999_999_999;

function readState() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (
      Number.isSafeInteger(stored?.saved) && stored.saved >= 0 && stored.saved <= maxAmount &&
      Number.isSafeInteger(stored.target) && stored.target > 0 && stored.target <= maxAmount
    ) return stored;
  } catch {}
  return { ...defaultState };
}

const id = (name) => document.getElementById(name);
const number = new Intl.NumberFormat("id-ID");
const percentage = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 });
const rupiah = (value) => "Rp" + number.format(value);
const deposit = id("deposit");
const price = id("price");
const status = id("status");
let state = readState();

function amount(input) {
  const value = input.value.trim();
  if (!/^(?:\d+|\d{1,3}(?:\.\d{3})+)$/.test(value)) return NaN;
  const parsed = Number(value.replaceAll(".", ""));
  return parsed > 0 && parsed <= maxAmount ? parsed : NaN;
}

function showStatus(message, error = false) {
  status.dataset.error = String(error);
  status.textContent = message;
}

function render() {
  const ratio = Math.min(100, state.saved / state.target * 100);
  const remaining = Math.max(0, state.target - state.saved);
  const percent = Math.min(99.99, Math.floor(ratio * 100) / 100);
  id("percent").textContent = ratio === 100 ? "100%" : ratio > 0 && percent === 0 ? "<0,01%" : percentage.format(percent) + "%";
  id("saved").textContent = rupiah(state.saved);
  id("target").textContent = rupiah(state.target);
  id("bar-target").textContent = rupiah(state.target);
  id("remaining").textContent = rupiah(remaining);
  id("progress-bar").value = ratio;
  if (remaining === 0) {
    id("motivation-title").textContent = "Target tercapai!";
    id("motivation-text").textContent = "Setoranmu sudah cukup untuk target harga MacBook Air.";
  } else if (ratio >= 50) {
    id("motivation-title").textContent = "Sudah lewat separuh jalan.";
    id("motivation-text").textContent = "Lanjutkan dengan ritme yang nyaman. Tinggal " + rupiah(remaining) + " lagi.";
  } else if (state.saved > 0) {
    id("motivation-title").textContent = "Kamu sudah mulai!";
    id("motivation-text").textContent = "Setiap setoran membawa MacBook incaranmu lebih dekat.";
  } else {
    id("motivation-title").textContent = "Mulai dari setoran pertama.";
    id("motivation-text").textContent = "Berapapun yang kamu sisihkan hari ini, targetmu jadi lebih dekat.";
  }
}

function update(next, message) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {
    showStatus("Browser gagal menyimpan data. Periksa izin penyimpanan lalu coba lagi.", true);
    return false;
  }
  state = next;
  render();
  showStatus(message);
  return true;
}

id("deposit-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const latest = readState();
  const value = amount(deposit);
  if (!Number.isFinite(value) || latest.saved + value > maxAmount) {
    showStatus("Masukkan nominal rupiah yang valid, misalnya 500.000.", true);
    deposit.focus();
    return;
  }
  if (update({ ...latest, saved: latest.saved + value }, "Setoran " + rupiah(value) + " ditambahkan.")) deposit.value = "";
});

id("target-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const value = amount(price);
  if (!Number.isFinite(value)) {
    showStatus("Masukkan target harga yang valid, misalnya 20.000.000.", true);
    price.focus();
    return;
  }
  if (update({ ...readState(), target: value }, "Target harga tersimpan.")) price.value = number.format(value);
});

window.addEventListener("storage", (event) => {
  if (event.key !== storageKey && event.key !== null) return;
  const previousTarget = state.target;
  state = readState();
  if (state.target !== previousTarget) price.value = number.format(state.target);
  render();
});

price.value = number.format(state.target);
render();

