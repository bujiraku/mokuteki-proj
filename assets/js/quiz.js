const CORRECT_ICON =
  '<svg width="1em" height="1em" viewBox="0 0 16 16" class="bi bi-bookmark-check-fill topright2" fill="currentColor" xmlns="http://www.w3.org/2000/svg">' +
  '<path fill-rule="evenodd" d="M4 0a2 2 0 0 0-2 2v13.5a.5.5 0 0 0 .74.439L8 13.069l5.26 2.87A.5.5 0 0 0 14 15.5V2a2 2 0 0 0-2-2H4zm6.854 5.854a.5.5 0 0 0-.708-.708L7.5 7.793 6.354 6.646a.5.5 0 1 0-.708.708l1.5 1.5a.5.5 0 0 0 .708 0l3-3z"/>' +
  "</svg>";

const WRONG_ICON =
  '<svg width="1em" height="1em" viewBox="0 0 16 16" class="bi bi-bookmark-x-fill topright2" fill="currentColor" xmlns="http://www.w3.org/2000/svg">' +
  '<path fill-rule="evenodd" d="M4 0a2 2 0 0 0-2 2v13.5a.5.5 0 0 0 .74.439L8 13.069l5.26 2.87A.5.5 0 0 0 14 15.5V2a2 2 0 0 0-2-2H4zm2.854 5.146a.5.5 0 1 0-.708.708L7.293 7 6.146 8.146a.5.5 0 1 0 .708.708L8 7.707l1.146 1.147a.5.5 0 1 0 .708-.708L8.707 7l1.147-1.146a.5.5 0 0 0-.708-.708L8 6.293 6.854 5.146z"/>' +
  "</svg>";

const NOTE_HTML =
  "<p><i><strong>Catatan : </strong>gunakan jenis huruf (kanji/kana) yang sesuai dengan yang terdapat dalam soal!</i></p>";

let currentIndex = 0;

function renderQuestion(index) {
  const container = document.getElementById("quiz-container");
  if (!container || !QUIZ_QUESTIONS[index]) return;

  const q = QUIZ_QUESTIONS[index];
  const isLast = index === QUIZ_QUESTIONS.length - 1;
  const nextLabel = isLast ? "Selesai" : "Ke Soal Berikutnya";
  const modalAttrs = isLast ? 'data-toggle="modal" data-target="#myModal"' : "";

  container.innerHTML = `
    <div id="quiz-active">
      <span class="topleft bg-salmon shadow-sm p-2 rounded">Soal nomor ${q.number} / ${QUIZ_QUESTIONS.length}</span>
      <div class="text-dec-1 text-left">
        <p>${q.instruction}</p>
        ${NOTE_HTML}
        ${q.promptHtml}
      </div>
      <form class="form-inline justify-content-center" id="quiz-form">
        <div class="alert alert-warning my-0 w-100" style="display: none;" id="quiz-empty">
          <strong>*Harap isi terlebih dahulu jawabannya</strong>
        </div>
        <input type="text" autocomplete="off" placeholder="tulis jawaban di sini..." id="quiz-input" class="form-control form-control-lg mr-sm-2 my-3">
        <button type="submit" class="btn btn-primary btn-lg">Periksa</button>
      </form>
      <div class="alert alert-success" style="display: none;" id="quiz-correct">
        ${CORRECT_ICON}
        <h3 class="alert-heading font-jp"><ruby>正<rp>(</rp><rt>せい</rt><rp>)</rp></ruby><ruby>解<rp>(</rp><rt>かい</rt><rp>)</rp></ruby></h3>
        Jawaban Anda <strong>Benar!</strong>
        ${q.correctHtml}
        ${q.explanationHtml}
      </div>
      <div class="alert alert-danger" style="display: none;" id="quiz-wrong">
        ${WRONG_ICON}
        <h3 class="alert-heading font-jp"><ruby>不<rp>(</rp><rt>ふ</rt><rp>)</rp></ruby><ruby>正<rp>(</rp><rt>せい</rt><rp>)</rp></ruby><ruby>解<rp>(</rp><rt>かい</rt><rp>)</rp></ruby></h3>
        Jawaban Anda Salah! &ThinSpace;<br>
        <button type="button" class="alert-link btn btn-danger" id="quiz-retry" style="color: #fff">Coba lagi</button>
        <p><i><strong>Catatan : </strong>gunakan jenis huruf (kanji/kana) yang sesuai dengan yang terdapat dalam soal. Tidak perlu menuliskan kalimat secara keseluruhan, cukup jawabannya saja. Ingat kembali materi yang telah dipelajari!</i></p>
      </div>
      <button type="button" class="btn btn-success float-md-right my-2" style="display: none;" id="quiz-next" ${modalAttrs}>${nextLabel}</button>
    </div>
  `;

  const form = document.getElementById("quiz-form");
  const input = document.getElementById("quiz-input");
  const emptyAlert = document.getElementById("quiz-empty");
  const correctAlert = document.getElementById("quiz-correct");
  const wrongAlert = document.getElementById("quiz-wrong");
  const retryBtn = document.getElementById("quiz-retry");
  const nextBtn = document.getElementById("quiz-next");

  input.addEventListener("input", () => {
    emptyAlert.style.display = "none";
    input.className = "form-control form-control-lg mr-sm-2 my-3";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const userAnswer = input.value.trim();

    if (userAnswer === "") {
      emptyAlert.style.display = "block";
      input.className = "form-control invalid-input form-control-lg mr-sm-2 my-3";
      return;
    }

    form.style.display = "none";
    if (userAnswer === q.answer) {
      correctAlert.style.display = "block";
      nextBtn.style.display = "block";
    } else {
      wrongAlert.style.display = "block";
    }
  });

  retryBtn.addEventListener("click", () => {
    wrongAlert.style.display = "none";
    form.style.display = "flex";
    input.value = "";
    input.focus();
  });

  nextBtn.addEventListener("click", () => {
    if (!isLast) {
      currentIndex += 1;
      renderQuestion(currentIndex);
    } else {
      container.style.display = "none";
    }
  });
}

function showAnswerKey() {
  const keyContainer = document.getElementById("skj");
  if (!keyContainer) return;

  keyContainer.innerHTML = QUIZ_QUESTIONS.map(
    (q) => `
      <div class="mb-4">
        <span class="bg-salmon shadow-sm p-2 rounded my-1 d-inline-block">Soal nomor ${q.number}</span>
        <div class="text-dec-1 text-left">
          <p>${q.instruction}</p>
          ${NOTE_HTML}
          ${q.promptHtml}
        </div>
        <div class="alert alert-success">
          ${CORRECT_ICON}
          <h3 class="alert-heading font-jp"><ruby>正<rp>(</rp><rt>せい</rt><rp>)</rp></ruby><ruby>解<rp>(</rp><rt>かい</rt><rp>)</rp></ruby></h3>
          Jawaban Anda <strong>Benar!</strong>
          ${q.correctHtml}
          ${q.explanationHtml}
        </div>
      </div>
    `
  ).join("");

  keyContainer.style.display = "block";
}

document.addEventListener("DOMContentLoaded", () => {
  renderQuestion(currentIndex);
  const showKeyBtn = document.getElementById("show-key-btn");
  if (showKeyBtn) {
    showKeyBtn.addEventListener("click", showAnswerKey);
  }
});
