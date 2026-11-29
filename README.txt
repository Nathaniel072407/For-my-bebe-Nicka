JENICKA — “PAYAPA SA IYONG PANGALAN”
A pink interactive gift-letter website inspired by the reference video.

FILES
- index.html : all screens, gift menu, and your complete letter
- style.css  : pink design, responsive layout, buttons, transitions
- script.js  : QR code, page navigation, music controls, fireworks
- music.mp3  : audio extracted from the MP4 you uploaded (included)

HOW TO RUN IN VS CODE
1. Extract this ZIP.
2. Open the extracted folder in Visual Studio Code.
3. Install the "Live Server" extension if you do not have it.
4. Right-click index.html > Open with Live Server.
5. The first screen shows the QR code and a "Preview the surprise" button.
6. To test the scanned experience on your computer, open the same page with ?gift=1
   at the end of the address, or press Preview the surprise.

HOW TO MAKE THE QR WORK ON SOMEONE ELSE'S PHONE
1. Publish the folder as a static website (GitHub Pages, Netlify, or another host).
2. Open the published website's main URL. The QR code is generated from that URL.
3. Scan the QR with a phone camera. It opens the question screen.
4. Tap YES, PLEASE! > A Letter to read the poem.

MUSIC — PAHINTULOT BY SHIREBOUND
- The music.mp3 file is included. It contains the audio track extracted from the MP4 you uploaded.
- The website attempts to start audio automatically when the QR destination loads.
- Browser restrictions may block unmuted autoplay. If blocked, a tap/click/keypress
  anywhere on the page should start it; the music button remains as a backup.
- The uploaded audio is included in this ZIP.

CUSTOMIZATION
- The poem is already inserted in index.html under <section id="letterPage">.
- Change the closing signature in index.html if you want.
- The "A Memory" gift is a placeholder. Add memory.jpg and uncomment the img line
  in index.html if you want to include a photo.

NOTES
- Internet is needed for the QR-code library and Google Fonts CDN.
- A QR code cannot open a website that is only saved on your computer.
- This uses JavaScript (JS), HTML, and CSS; it does not require Java language.

AUTOPLAY UPDATE
- Music attempts to play immediately on the QR landing page (?gift=1), without needing the gift/letter buttons first.
- Browsers can block autoplay with sound. If blocked, a music button remains available as a fallback.
- The project does not include copyrighted audio. Add a legally obtained audio file named music.mp3.
- Track requested: “Pahintulot” by Shirebound.


10-PHOTO GALLERY
- Open the "A Memory" tile to see the 10 photo spaces.
- There is a photos folder in the project.
- Replace the sample/placeholder files with your own pictures.
- Keep these exact filenames:
  photo1.jpg
  photo2.jpg
  photo3.jpg
  photo4.jpg
  photo5.jpg
  photo6.jpg
  photo7.jpg
  photo8.jpg
  photo9.jpg
  photo10.jpg
- If your pictures are PNG, either convert them to JPG or update the matching
  image filename in index.html to .png.
- You do not need to change CSS or JavaScript when replacing the photos.
