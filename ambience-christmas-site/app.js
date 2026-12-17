const books = [
['Genesis',50],['Exodus',40],['Leviticus',27],['Numbers',36],['Deuteronomy',34],['Joshua',24],['Judges',21],['Ruth',4],['1 Samuel',31],['2 Samuel',24],['1 Kings',22],['2 Kings',25],['1 Chronicles',29],['2 Chronicles',36],['Ezra',10],['Nehemiah',13],['Esther',10],['Job',42],['Psalms',150],['Proverbs',31],['Ecclesiastes',12],['Song of Solomon',8],['Isaiah',66],['Jeremiah',52],['Lamentations',5],['Ezekiel',48],['Daniel',12],['Hosea',14],['Joel',3],['Amos',9],['Obadiah',1],['Jonah',4],['Micah',7],['Nahum',3],['Habakkuk',3],['Zephaniah',3],['Haggai',2],['Zechariah',14],['Malachi',4],['Matthew',28],['Mark',16],['Luke',24],['John',21],['Acts',28],['Romans',16],['1 Corinthians',16],['2 Corinthians',13],['Galatians',6],['Ephesians',6],['Philippians',4],['Colossians',4],['1 Thessalonians',5],['2 Thessalonians',3],['1 Timothy',6],['2 Timothy',4],['Titus',3],['Philemon',1],['Hebrews',13],['James',5],['1 Peter',5],['2 Peter',3],['1 John',5],['2 John',1],['3 John',1],['Jude',1],['Revelation',22]
];
const bookSelect=document.querySelector('#bookSelect');const chapterSelect=document.querySelector('#chapterSelect');const output=document.querySelector('#bibleOutput');
books.forEach(([name])=>{const o=document.createElement('option');o.value=name;o.textContent=name;bookSelect.append(o)});
function updateChapters(){const book=books.find(b=>b[0]===bookSelect.value);chapterSelect.innerHTML='';for(let i=1;i<=book[1];i++){const o=document.createElement('option');o.value=i;o.textContent=`Chapter ${i}`;chapterSelect.append(o)}}
bookSelect.addEventListener('change',updateChapters);updateChapters();
async function loadChapter(){const book=bookSelect.value;const chapter=chapterSelect.value;output.innerHTML='<div class="empty-state">Loading scripture…</div>';try{const response=await fetch(`https://bible-api.com/${encodeURIComponent(book)}%20${chapter}?translation=kjv`);if(!response.ok)throw new Error('Unable to load this chapter.');const data=await response.json();output.innerHTML=`<h3>${data.reference}</h3>`+data.verses.map(v=>`<p class="verse"><sup>${v.verse}</sup>${escapeHtml(v.text.trim())}</p>`).join('')}catch(e){output.innerHTML='<div class="empty-state"><h3>Could not load this chapter</h3><p>Please check your internet connection and try again.</p></div>'}}
document.querySelector('#loadChapter').addEventListener('click',loadChapter);
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

const CAROLS_API = "https://script.google.com/macros/s/AKfycbySXkxviUpXK_HhwwMsN79yxASQdQypF48oHaCciE0idLLtk_pUcqAeXsls0szk4AdT/exec";

async function loadCarols() {
  const list = document.querySelector('#carolList');

  try {
    const response = await fetch(CAROLS_API);

    if (!response.ok) {
      throw new Error('Could not fetch songs');
    }

    const songs = await response.json();

    // Ignore empty rows in the spreadsheet.
    const validSongs = songs.filter(song =>
      song.title && song.title.trim()
    );

    if (!validSongs.length) {
      list.textContent = 'No carols have been added yet.';
      return;
    }

    list.innerHTML = '';

    validSongs.forEach((song, index) => {
      const button = document.createElement('button');
      button.className = 'carol-button';
      button.textContent = song.title;

      button.addEventListener('click', () => {
        document.querySelectorAll('.carol-button')
          .forEach(item => item.classList.remove('active'));

        button.classList.add('active');

        const panel = document.querySelector('#lyricsPanel');
        panel.innerHTML = '';

        const label = document.createElement('span');
        label.className = 'eyebrow';
        label.textContent = song.language || 'CHRISTMAS CAROL';

        const title = document.createElement('h3');
        title.textContent = song.title;

        const lyrics = document.createElement('p');
        lyrics.textContent = song.lyrics || 'Lyrics coming soon.';
        lyrics.style.whiteSpace = 'pre-wrap';

        panel.append(label, title, lyrics);
      });

      list.append(button);

      if (index === 0) button.click();
    });

  } catch (error) {
    list.textContent = 'Unable to load carols. Please refresh the page.';
    console.error(error);
  }
}

loadCarols();

// Automatically check for new songs every 60 seconds.
setInterval(loadCarols, 60000);
