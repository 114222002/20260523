import './style.css'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="card">
    <div class="avatar">👨‍💻</div>
    <h1>你好，我是你的名字</h1>
    <p>這是我用網頁版開源軟體開發的第一個網站！正在學習 Web 開發中。</p>
    
    <div class="tag-container">
      <span class="tag">HTML5</span>
      <span class="tag">CSS3</span>
      <span class="tag">JavaScript</span>
    </div>

    <button id="greeting-btn" type="button">發送問候</button>
  </div>
`

document.querySelector('#greeting-btn')?.addEventListener('click', () => {
  alert('哈囉！很高興見到你！');
});