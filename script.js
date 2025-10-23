
        var quotes = [
            "1. Haiii bububb Jejell yang cantikk, lucuu, imutt, dan selalu bikin Apiss gemesss 🥰💞",
            "2. Semangat terus yaa bububb akuuu, bentar lagi ujian kamu nih 😉💪🏻",
            "3. Dikit lagi kok sayang, Apiss yakin banget bububb pasti bisaa 🎯🤍",
            "4. Tetep percaya diri yaa bububb, kayak Apiss yang selalu percaya sama bububbb ❤️",
            "5. Kerja keras bububb tuh keren banget, Apiss liat semua usaha bububbb 🌟🥺",
            "6. Kalau capekkk, istirahat dulu ya bububb Jejell biar nanti makin semangat lagi 😋☺️",
            "7. Bububb tuh hebat banget, seriuss tiap harii apiss selaluu kagum liat bububb 💎💞",
            "8. Apiss bersyukur banget punya bububb Jejell 🚀🥰",
            "9. Apiss selalu percaya sama bububb, bububb tuh luar biasa banget ✨💖",
            "10. Gapapa capek dikit ya sayang, sini peluk dulu biar tenang 🤗💞",
            "11. Semoga hasilnya nanti memuaskan ya bububb Jejell, Aamiin 😇🤍",
            "12. Dan semoga suatu hari nanti di waktu yang tepat, kita cepet ketemu yaa bububb🥰🥰", 
            "13. Soalnya Apiss kangen banget sama bububbb 🤍🥺"
        ];

        var examDate = new Date();
        examDate.setDate(examDate.getDate() + 1);
        examDate.setHours(13, 0, 0, 0);

        function updateCountdown() {
            var now = new Date().getTime();
            var distance = examDate - now;

            var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            var seconds = Math.floor((distance % (1000 * 60)) / 1000);

            document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
            document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
            document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
        }

        setInterval(updateCountdown, 1000);
        updateCountdown();

        var currentQuote = 0;
        function updateQuote() {
            var quoteElement = document.getElementById('quote');
            quoteElement.style.animation = 'none';
            setTimeout(function() {
                quoteElement.textContent = quotes[currentQuote];
                quoteElement.style.animation = 'fadeIn 0.5s ease-in';
                currentQuote = (currentQuote + 1) % quotes.length;
            }, 50);
        }

        updateQuote();
        setInterval(updateQuote, 8000);

        var progressSlider = document.getElementById('progress-slider');
        var progressCircle = document.getElementById('progress-ring-circle');
        var progressText = document.getElementById('progress-text');
        var radius = 70;
        var circumference = 2 * Math.PI * radius;

        function updateProgress(value) {
            var offset = circumference - (value / 100) * circumference;
            progressCircle.style.strokeDashoffset = offset;
            progressText.textContent = value + '%';
        }

        progressSlider.addEventListener('input', function(e) {
            var value = e.target.value;
            updateProgress(value);
            e.target.style.setProperty('--value', value + '%');
        });

        // MOOD TRACKER - Sudah diperbaiki
        var moodButtons = document.querySelectorAll('#mood-tracker .emoji-btn');
        var moodMessage = document.getElementById('mood-message');
        var moodMessages = [
            "Ututuutuu kenapaa bububb, kan ada apiss diciniii 🥺💖",
            "Gapapa sayang, Apiss selalu ada buat bububb!! 💪😊",
            "Santai aja ya bububb, pelan-pelan!! 🌟💕",
            "Wah bububb udah mulai semangat nih! Good Girl! ✨😍",
            "Yeayy bububb lagi happy! Apiss ikut seneng! 🥰💓"
        ];

        // Hapus active class dari semua mood buttons di awal
        moodButtons.forEach(function(btn) {
            btn.classList.remove('active');
        });

        moodButtons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                moodButtons.forEach(function(b) {
                    b.classList.remove('active');
                });
                btn.classList.add('active');
                var mood = parseInt(btn.dataset.mood);
                moodMessage.textContent = moodMessages[mood];
            });
        });

        // ENERGY TRACKER - Sudah diperbaiki
        var energyButtons = document.querySelectorAll('#energy-tracker .emoji-btn');
        var energyMessage = document.getElementById('energy-message');
        var energyModal = document.getElementById('energyModal');
        var energyMessages = [
            "",
            "Wihh bububb full power nih! Apiss suka! ✨"
        ];

        // Hapus active class dari semua energy buttons di awal
        energyButtons.forEach(function(btn) {
            btn.classList.remove('active');
        });

        energyButtons.forEach(function(btn) {
            btn.addEventListener('click', function() {
                energyButtons.forEach(function(b) {
                    b.classList.remove('active');
                });
                btn.classList.add('active');
                var energy = parseInt(btn.dataset.energy);

                if (energy === 0) {
                    energyModal.style.display = 'block';
                    energyMessage.textContent = '';
                } else {
                    energyMessage.textContent = energyMessages[energy];
                }
            });
        });

        function pilihKopi() {
            energyModal.style.display = 'none';
            energyMessage.textContent = 'Beli kopi dulu ayoo bububbb! ☕💕';
        }

        function pilihPelukan() {
            energyModal.style.display = 'none';
            energyMessage.textContent = 'Utututu cini peyuk dulu! 🤗💞';
        }

        window.onclick = function(event) {
            if (event.target == energyModal) {
                energyModal.style.display = 'none';
            }
            if (event.target == musicModal) {
                musicModal.style.display = 'none';
            }
        }

        // MUSIC PLAYER
        var musicModal = document.getElementById('musicModal');
        var audioPlayer = document.getElementById('audio-player');
        var audioSource = document.getElementById('audio-source');
        var nowPlaying = document.getElementById('now-playing');
        var audioContainer = document.getElementById('audio-player-container');

        var playlistIndo = [
            { title: "Glenn Fredly - Kasih Putih", src: "music/indo/kasih putih.mp3" },
            { title: "Adera - Lebih Indah", src: "music/indo/lebih indah.mp3" },
            { title: "Barasuara - Terbuang Dalam Waktu", src: "music/indo/terbuang dalam waktu.mp3" }
        ];

        var playlistBarat = [
            { title: "The 1975 - About You", src: "music/barat/about you.mp3" },
            { title: "Lany - !you", src: "music/barat/you!.mp3" },
            { title: "Lullaboy - Life with u", src: "music/barat/life with u.mp3" }
        ];

        var currentPlaylist = [];
        var currentIndex = 0;

        function openMusicModal() {
            musicModal.style.display = 'block';
        }

        function pilihLaguIndo() {
            currentPlaylist = playlistIndo;
            currentIndex = 0;
            playMusic();
            musicModal.style.display = 'none';
        }

        function pilihLaguBarat() {
            currentPlaylist = playlistBarat;
            currentIndex = 0;
            playMusic();
            musicModal.style.display = 'none';
        }

        function playMusic() {
            if (currentPlaylist.length > 0) {
                audioSource.src = currentPlaylist[currentIndex].src;
                nowPlaying.textContent = "🎵 Now Playing: " + currentPlaylist[currentIndex].title;
                audioPlayer.load();
                audioPlayer.play();
                audioContainer.style.display = 'block';
            }
        }

        // Auto next song
        audioPlayer.addEventListener('ended', function() {
            currentIndex = (currentIndex + 1) % currentPlaylist.length;
            playMusic();
        });

        document.getElementById('days-prepared').textContent = '30+';
