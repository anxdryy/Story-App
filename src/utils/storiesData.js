// =============================================
// storiesData.js — Fetch & cache DATA.json
// =============================================

const DATA_URL = 'https://raw.githubusercontent.com/dicodingacademy/a565-webtools-labs/099-shared-files/proyek-awal/DATA.json';

let _cachedStories = null;

/**
 * Fetch stories dari DATA.json (dengan caching)
 * @returns {Promise<Array>} array of story objects
 */
export async function fetchStories() {
  if (_cachedStories) return _cachedStories;

  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const data = await response.json();
    if (!data.error && Array.isArray(data.listStory)) {
      _cachedStories = data.listStory;
      return _cachedStories;
    }
    throw new Error(data.message || 'Invalid data format');
  } catch (err) {
    console.error('[storiesData] Gagal fetch:', err);
    return _getFallbackData();
  }
}

/**
 * Fallback data jika fetch gagal
 */
function _getFallbackData() {
  return [
    {
      id: 'story-fallback-001',
      name: 'John Doe',
      description: 'Hari ini saya mengunjungi tempat wisata yang sangat indah di pesisir pantai. Pemandangannya luar biasa dan membuat hati tenang.',
      photoUrl: 'https://story-api.dicoding.dev/images/stories/photos-1641623658595_dummy-pic.png',
      createdAt: '2022-01-08T06:34:18.598Z',
      lat: -10.212,
      lon: -16.002,
    },
    {
      id: 'story-fallback-002',
      name: 'Jane Smith',
      description: 'Kopi pagi selalu menjadi ritual yang menyenangkan. Ada sesuatu yang ajaib tentang aroma kopi segar yang baru diseduh.',
      photoUrl: 'https://story-api.dicoding.dev/images/stories/photos-1641623658595_dummy-pic.png',
      createdAt: '2022-03-15T09:20:00.000Z',
      lat: -6.200,
      lon: 106.816,
    },
  ];
}

/**
 * Add story baru ke local state (simulasi POST)
 * @param {{ description: string, photoFile: File }} storyData
 * @returns {Promise<object>}
 */
export async function addStory({ description, photoFile }) {
  // Simulasi upload - dalam production gunakan API endpoint sungguhan
  return new Promise((resolve) => {
    setTimeout(() => {
      const objectUrl = URL.createObjectURL(photoFile);
      const newStory = {
        id:          `story-local-${Date.now()}`,
        name:        'Anda',
        description: description,
        photoUrl:    objectUrl,
        createdAt:   new Date().toISOString(),
        lat:         null,
        lon:         null,
      };

      if (_cachedStories) {
        _cachedStories = [newStory, ..._cachedStories];
      }

      resolve({ success: true, story: newStory });
    }, 800);
  });
}

/**
 * Dapatkan inisial dari nama untuk avatar
 * @param {string} name
 * @returns {string}
 */
export function getInitials(name = '') {
  return name
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}
