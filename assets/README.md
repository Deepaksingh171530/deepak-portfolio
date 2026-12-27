# Assets Folder

Drop your personal media files here:

1. **Profile Photo (`profile.jpg`)**
   - Save a square headshot as `assets/profile.jpg`.
   - Open `index.html`, find the `<!-- <img src="assets/profile.jpg" ... /> -->` line inside `.profile-identity`, uncomment it, and remove the `.avatar-monogram` div.

2. **Resume PDF (`Deepak_Kumar_Resume.pdf`)** *(optional)*
   - Save your PDF resume here if you want to add a direct "Download Resume" button in the hero section:
     ```html
     <a href="assets/Deepak_Kumar_Resume.pdf" download class="btn btn-outline">
       Download Resume
     </a>
     ```
