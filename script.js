/* ---------- Hero slideshow: crossfades the cover images every 4 seconds ---------- */
(function () {
  var slides = Array.prototype.slice.call(document.querySelectorAll('.hero-slide'));
  if (slides.length < 2) return;

  var current = 0;
  setInterval(function () {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 4000);
})();

/* ---------- Band rooms: click a room to open its modal, synced with the URL hash ---------- */
(function () {
  var rooms = {
    '2d': {
      title: "2D's Room",
      img: 'Imgs/bandRoms/2DsRoom.png',
      desc: "The spacey, cluttered room of the band's calm frontman, 2D hates Murdoc with a passion."
    },
    murdoc: {
      title: "Murdoc's Room",
      img: 'Imgs/bandRoms/MurdocsRoom.png',
      desc: 'The dark, chaotic lair of the self-proclaimed founder, he stays inside his winnebago.'
    },
    noodle: {
      title: "Noodle's Room",
      img: 'Imgs/bandRoms/NoodlesRoom.png',
      desc: "The cozy, red-walled hideout of the band's quiet guitarist, where she draws and records demos between tours."
    },
    russel: {
      title: "Russel's Room",
      img: 'Imgs/bandRoms/RusselsRoom.png',
      desc: "The dim, yellow-walled studio of the band's drummer, packed with speakers and the spirits that keep him company."
    }
  };

  var modal = document.getElementById('room-modal');
  var closeBtn = document.getElementById('room-modal-close');
  var img = document.getElementById('room-modal-img');
  var title = document.getElementById('room-modal-title');
  var desc = document.getElementById('room-modal-desc');

  if (!modal) return;

  var lastFocused = null;

  function openRoom(key) {
    var room = rooms[key];
    if (!room) return;

    img.src = room.img;
    img.alt = room.title;
    title.textContent = room.title;
    desc.textContent = room.desc;

    if (!modal.classList.contains('open')) {
      lastFocused = document.activeElement;
      document.body.classList.add('modal-open');
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    closeBtn.focus();
  }

  function closeRoom() {
    if (!modal.classList.contains('open')) return;

    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');

    if (location.hash.indexOf('#room-') === 0) {
      history.replaceState(null, '', location.pathname + location.search);
    }

    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  function syncFromHash() {
    var match = location.hash.match(/^#room-(.+)$/);
    if (match && rooms[match[1]]) {
      openRoom(match[1]);
    } else {
      closeRoom();
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll('.room'), function (button) {
    button.addEventListener('click', function () {
      var key = button.dataset.room;
      if (location.hash === '#room-' + key) {
        openRoom(key);
      } else {
        location.hash = 'room-' + key;
      }
    });
  });

  closeBtn.addEventListener('click', closeRoom);

  modal.addEventListener('click', function (event) {
    if (event.target === modal) closeRoom();
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeRoom();
  });

  window.addEventListener('hashchange', syncFromHash);
  syncFromHash();
})();

/* ---------- Albums: coverflow-style carousel, center album opens YouTube ---------- */
(function () {
  var albums = [
    {
      title: 'Gorillaz',
      phase: 1,
      img: 'Imgs/Album/Album1.png',
      link: 'https://www.youtube.com/playlist?list=PLHwvDXmNUa93W-eDTDFWjpVJFfV8ZKUXu'
    },
    {
      title: 'Demon Days',
      phase: 2,
      img: 'Imgs/Album/Album2.png',
      link: 'https://www.youtube.com/playlist?list=PLxzSZG7g8c8xSdLdrwSQAdxGeA9WZQ6EW'
    },
    {
      title: 'Plastic Beach',
      phase: 3,
      img: 'Imgs/Album/Album3.png',
      link: 'https://www.youtube.com/playlist?list=PLxzSZG7g8c8xYzHnxKrYxJ2FobX8rd2_C'
    },
    {
      title: 'The Fall',
      phase: 3,
      img: 'Imgs/Album/Album  the fall 3(separate album but came out the same year as plastic beach).png',
      link: 'https://www.youtube.com/playlist?list=PLeV1mJs_wDvpzTJ6yXb90eHpdkU9Jv5aw'
    },
    {
      title: 'Humanz',
      phase: 4,
      img: 'Imgs/Album/Album 4.png',
      link: 'https://www.youtube.com/playlist?list=PLmYsGKowtje-gZ5zdBtiF_jmYPe_-tUJH'
    },
    {
      title: 'The Now Now',
      phase: 5,
      img: 'Imgs/Album/Album 5.png',
      link: 'https://www.youtube.com/playlist?list=PLYZmrxnxYUMNXt-DXorPbKXHxB9Mm7ZGH'
    },
    {
      title: 'Song Machine, Season One: Strange Timez',
      phase: 6,
      img: 'Imgs/Album/Album 6.png',
      link: 'https://www.youtube.com/playlist?list=PLxA687tYuMWja9nqeXUzc2KmdglKjKKdn'
    },
    {
      title: 'Cracker Island',
      phase: 7,
      img: 'Imgs/Album/Album 7.png',
      link: 'https://www.youtube.com/playlist?list=PLxA687tYuMWhmu3r_FRyOUS7qkShN2J-6'
    },
    {
      title: 'The Mountain',
      phase: 8,
      img: 'Imgs/Album/Album 8.png',
      link: 'https://www.youtube.com/playlist?list=PLxA687tYuMWhjc0EHIDyGY0mz64l0xgoS'
    }
  ];

  var stage = document.getElementById('album-stage');
  var prevBtn = document.getElementById('album-prev');
  var nextBtn = document.getElementById('album-next');
  var caption = document.getElementById('album-caption');
  var section = document.getElementById('albums');

  if (!stage) return;

  var current = 0;
  var swiped = false;

  var cards = albums.map(function (album, index) {
    var card = document.createElement('a');
    card.className = 'album-card';
    card.href = album.link;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    card.dataset.index = String(index);
    card.title = album.title + ' — Phase ' + album.phase;

    var image = document.createElement('img');
    image.src = album.img;
    image.alt = album.title + ' album cover';
    image.loading = index === 0 ? 'eager' : 'lazy';
    image.decoding = 'async';
    card.appendChild(image);

    card.addEventListener('click', function (event) {
      if (swiped) {
        event.preventDefault();
        return;
      }
      if (index === current) return;
      event.preventDefault();
      show(index);
    });

    stage.appendChild(card);
    return card;
  });

  function show(index) {
    current = Math.max(0, Math.min(albums.length - 1, index));

    cards.forEach(function (card, i) {
      var offset = i - current;
      var position;
      if (offset === 0) position = 'is-center';
      else if (offset === -1) position = 'is-left';
      else if (offset === 1) position = 'is-right';
      else position = offset < 0 ? 'is-far-left' : 'is-far-right';

      card.classList.remove('is-center', 'is-left', 'is-right', 'is-far-left', 'is-far-right');
      card.classList.add(position);
      card.setAttribute('aria-current', offset === 0 ? 'true' : 'false');
      card.setAttribute(
        'aria-label',
        offset === 0
          ? albums[i].title + ' — open the full album on YouTube'
          : 'Show ' + albums[i].title
      );
      card.tabIndex = Math.abs(offset) > 1 ? -1 : 0;
    });

    if (caption) {
      caption.textContent = '';
      var name = document.createElement('strong');
      name.textContent = albums[current].title;
      caption.appendChild(name);
      caption.appendChild(document.createTextNode(' — Phase ' + albums[current].phase));
      var hint = document.createElement('span');
      hint.className = 'caption-hint';
      hint.textContent = 'Click the center album to open it on YouTube';
      caption.appendChild(hint);
    }

    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === albums.length - 1;
  }

  prevBtn.addEventListener('click', function () {
    show(current - 1);
  });

  nextBtn.addEventListener('click', function () {
    show(current + 1);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    if (document.body.classList.contains('modal-open')) return;
    if (!section.contains(event.target) && !section.contains(document.activeElement)) return;
    if (event.key === 'ArrowLeft') show(current - 1);
    else show(current + 1);
  });

  var pointerStartX = null;

  stage.addEventListener('pointerdown', function (event) {
    pointerStartX = event.clientX;
  });

  stage.addEventListener('pointerup', function (event) {
    if (pointerStartX === null) return;
    var dx = event.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(dx) < 40) return;

    swiped = true;
    setTimeout(function () {
      swiped = false;
    }, 80);

    if (dx < 0) show(current + 1);
    else show(current - 1);
  });

  stage.addEventListener('pointercancel', function () {
    pointerStartX = null;
  });

  show(0);
})();
