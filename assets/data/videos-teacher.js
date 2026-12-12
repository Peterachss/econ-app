// Videos your Business teacher linked in the class slides (SEQTA decks), titles confirmed live through YouTube oEmbed.
// They go first in each topic's list; the curated videos in videos.js stay, and a video already listed is skipped.
(function () {
  const TEACHER = {
   "b11": [
    {
     "url": "https://www.youtube.com/watch?v=E5HCRwYnu00",
     "title": "Gymshark: He built a billion dollar fitnesswear brand in his 20s | CNBC Make It",
     "channel": "CNBC International",
     "note": "From your teacher's 1.1 What is a business slides."
    }
   ],
   "b12": [
    {
     "url": "https://www.youtube.com/watch?v=-TIccp2hg6E",
     "title": "Change Please NEW Summary Video",
     "channel": "Change Please",
     "note": "From your teacher's 1.2 Types of business entities slides."
    },
    {
     "url": "https://www.youtube.com/watch?v=H0ddna58suE",
     "title": "Limited Liability and Unlimited Liability | The Key Differences Explained!",
     "channel": "Two Teachers",
     "note": "From your teacher's 1.2 Types of business entities slides."
    },
    {
     "url": "https://www.youtube.com/watch?v=DfdoKZco27E",
     "title": "“We’ve created a distillery – what can YOUR community create?” | Reimagine your community",
     "channel": "Co-operatives UK",
     "note": "From your teacher's 1.2 Types of business entities slides."
    },
    {
     "url": "https://www.youtube.com/watch?v=6cUUbBTvvMs",
     "title": "Giving Vietnamese Street Kids a Chance - CNN",
     "channel": "Blue Dragon Children's Foundation",
     "note": "From your teacher's 1.2 Types of business entities slides."
    },
    {
     "url": "https://www.youtube.com/watch?v=E1xkXZs0cAQ",
     "title": "UNICEF | for every child",
     "channel": "UNICEF",
     "note": "From your teacher's 1.2 Types of business entities slides."
    }
   ],
   "b13": [
    {
     "url": "https://www.youtube.com/watch?v=wtDaP18OGfw",
     "title": "The Inventor: Out for Blood in Silicon Valley (2019) | Official Trailer | HBO",
     "channel": "HBO",
     "note": "From your teacher's 1.3 Business objectives slides."
    },
    {
     "url": "https://www.youtube.com/watch?v=xnPwwQWddLQ",
     "title": "How ‘Natural’ Food Labels Are Misleading Consumers | NBC Nightly News",
     "channel": "NBC News",
     "note": "From your teacher's 1.3 Business objectives slides."
    },
    {
     "url": "https://www.youtube.com/watch?v=Ytz62ecp-gE",
     "title": "Fair Work launches legal action against Adelaide bubble tea operator | ABC News",
     "channel": "ABC News (Australia)",
     "note": "From your teacher's 1.3 Business objectives slides."
    },
    {
     "url": "https://www.youtube.com/watch?v=hn1sGvvdK9Q",
     "title": "Nissan and Habitat Build 500th Home",
     "channel": "Nissan",
     "note": "From your teacher's 1.3 Business objectives slides."
    },
    {
     "url": "https://www.youtube.com/watch?v=YNSYDTJsRSU",
     "title": "Ikea's furniture buy-back scheme",
     "channel": "Reuters",
     "note": "From your teacher's 1.3 Business objectives slides."
    }
   ],
   "b14": [
    {
     "url": "https://www.youtube.com/watch?v=n7gHRcpahTU",
     "title": "Uber, Lyft drivers respond to AB 5 and Prop 22 in California",
     "channel": "CBS 8 San Diego",
     "note": "From your teacher's 1.4 Stakeholders slides."
    },
    {
     "url": "https://www.youtube.com/watch?v=4s4CU76te8s",
     "title": "Chinese firms bet on plant-based meat as coronavirus fuels healthy eating trend",
     "channel": "Reuters",
     "note": "From your teacher's 1.4 Force field analysis slides."
    }
   ],
   "b21": [
    {
     "url": "https://www.youtube.com/watch?v=3xks6OHNg58",
     "title": "Day in Life of Human Resources",
     "channel": "TVH Americas",
     "note": "From your teacher's 2.1 Introduction to human resources slides."
    },
    {
     "url": "https://www.youtube.com/watch?v=4GbOZdRTx3U",
     "title": "Are work-from-home arrangements here to stay? | The Business | ABC News",
     "channel": "ABC News (Australia)",
     "note": "From your teacher's 2.1 Introduction to human resources slides."
    },
    {
     "url": "https://www.youtube.com/watch?v=OXT8xdqcAoU",
     "title": "What is a gig economy?",
     "channel": "TED-Ed",
     "note": "From your teacher's 2.1 Introduction to human resources slides."
    }
   ],
   "b22": [
    {
     "url": "https://www.youtube.com/watch?v=GV-pPtSh-xQ",
     "title": "The Office Bureaucracy",
     "channel": "Random Budget Gaming",
     "note": "From your teacher's 2.2 Organizational structure slides."
    }
   ],
   "b24": [
    {
     "url": "https://www.youtube.com/watch?v=H9LSopkLbpw",
     "title": "How to keep your team motivated",
     "channel": "Kellogg School of Management",
     "note": "From your teacher's 2.4 Motivation and demotivation slides."
    },
    {
     "url": "https://www.youtube.com/watch?v=nmqAl-8I838",
     "title": "David McClelland Explained | Need for Achievement, Need for Power, Need for Affiliation",
     "channel": "Psychology Exposed",
     "note": "From your teacher's 2.4 Motivation and demotivation slides."
    },
    {
     "url": "https://www.youtube.com/watch?v=ZpAwJKq8TOc",
     "title": "Self-Determination Theory Explained",
     "channel": "Psychology Exposed",
     "note": "From your teacher's 2.4 Motivation and demotivation slides."
    },
    {
     "url": "https://www.youtube.com/watch?v=5m_gKt91Xlk",
     "title": "Equity Theory of Motivation Explained",
     "channel": "Psychology Exposed",
     "note": "From your teacher's 2.4 Motivation and demotivation slides."
    },
    {
     "url": "https://www.youtube.com/watch?v=WDgF7Avijlc",
     "title": "What is Victor Vroom's Expectancy Theory? Process of Model of Motivation",
     "channel": "Management Courses - Mike Clayton",
     "note": "From your teacher's 2.4 Motivation and demotivation slides."
    }
   ],
   "b25": [
    {
     "url": "https://www.youtube.com/watch?v=2aiJY4xfeZc",
     "title": "Organisational Culture – Eats strategy for breakfast",
     "channel": "Ducere Global Business School",
     "note": "From your teacher's 2.5 Organizational culture slides."
    },
    {
     "url": "https://www.youtube.com/watch?v=rL6kzWPZZ6I",
     "title": "HOW LEADERS INFLUENCE ORGANIZATIONAL CULTURE| Leading Transformational Change Ep. 004 |",
     "channel": "Heart Management",
     "note": "From your teacher's 2.5 Organizational culture slides."
    }
   ]
  };
  const all = window.TOPIC_VIDEOS = window.TOPIC_VIDEOS || {};
  const vid = u => { const m = /(?:[?&]v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/.exec(String(u || '')); return m ? m[1] : String(u || ''); };
  Object.keys(TEACHER).forEach(id => {
    const have = Array.isArray(all[id]) ? all[id] : [];
    const seen = new Set(have.map(v => vid(v && v.url)));
    const add = TEACHER[id].filter(v => !seen.has(vid(v.url)));
    all[id] = add.concat(have);
  });
})();
