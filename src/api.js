import config from './config';

const fetchPosts = async () => {
  try {
    const response = await fetch(`${config.apiUrl}posts?status=publish,draft,trash`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Basic ' + config.authKey,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch posts');
    }

    return await response.json();

  } catch (error) {
    console.log(error);
  }
};

const fetchFeatureImages = async (posts) => {
  if (posts.length === 0) return;

  const images = {};

  try {
    await Promise.all(
      posts.map(async (post) => {
        if (!post.featured_media) {
          images[post.id] = null;
          return;
        }

        const response = await fetch(`${config.apiUrl}media/${post.featured_media}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Basic ' + config.authKey,
          },
        });

        if (!response.ok) {
          images[post.id] = null;
          return;
        }

        const data = await response.json();
        images[post.id] = data.source_url;
      })
    );

    return images;

  } catch (error) {
    console.log(error);
  }
};

const fetchCategories = async () => {
  try {
    const response = await fetch(`${config.apiUrl}categories`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Basic ' + config.authKey,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch categories');
    }

    const data = await response.json();

    return data.reduce((acc, category) => {
      acc[category.id] = category.name;
      return acc;
    }, {});

  } catch (error) {
    console.log(error);
  }
};

const addSinglePost = async (postData) => {
  try {
    const response = await fetch(`${config.apiUrl}posts`, {
      method: 'POST',
      body: JSON.stringify(postData),
      headers: {
        'Authorization': 'Basic ' + config.authKey,
        'Content-Type': 'application/json',
      }
    });

    if (!response.ok) {
      throw new Error('Failed to add post');
    }

    const data = await response.json();
    return data;

  } catch (error) {
    console.error(error);
  }
};

const uploadFeaturedImage = async (featuredImage) => {
  const formData = new FormData();
  formData.append('file', featuredImage);
  formData.append('alt_text', 'Featured Image');

  try {
    const response = await fetch(`${config.apiUrl}media`, {
      method: 'POST',
      body: formData,
      headers: {
        'Authorization': 'Basic ' + config.authKey,
      }
    });

    if (!response.ok) {
      throw new Error('Failed to upload featured image');
    }

    const data = await response.json();
    return data.id;

  } catch (error) {
    console.error(error);
    return null;
  }
};

const fetchSinglePost = async (postId) => {
  try {
    const response = await fetch(`${config.apiUrl}posts/${postId}`, {
      method: 'GET',
      headers: {
        'Authorization': 'Basic ' + config.authKey,
      }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch single post');
    }

    const data = await response.json();
    return data;

  } catch (error) {
    console.error(error);
  }
};

const updateSinglePost = async (postId, postData) => {
  try {
    const response = await fetch(`${config.apiUrl}posts/${postId}`, {
      method: 'PUT',
      body: JSON.stringify(postData),
      headers: {
        'Authorization': 'Basic ' + config.authKey,
        'Content-Type': 'application/json',
      }
    });

    if (!response.ok) {
      throw new Error('Failed to update post');
    }

    const data = await response.json();
    return data;

  } catch (error) {
    console.error(error);
  }
};

const fetchFeaturedImage = async (featuredImageId) => {
  try {
    const response = await fetch(`${config.apiUrl}media/${featuredImageId}`, {
      method: 'GET',
      headers: {
        'Authorization': 'Basic ' + config.authKey,
      }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch featured image');
    }

    const data = await response.json();
    return data.source_url;

  } catch (error) {
    console.error(error);
    return null;
  }
};

const deleteSinglePost = async (postId) => {
  try {
    const response = await fetch(`${config.apiUrl}posts/${postId}/?force=true`, {
      method: 'DELETE',
      headers: {
        'Authorization': 'Basic ' + config.authKey,
      }
    });

    if (!response.ok) {
      throw new Error('Failed to delete post');
    }

    const data = await response.json();
    return data;

  } catch (error) {
    console.error(error);
  }
};

export {
  fetchPosts,
  fetchFeatureImages,
  fetchCategories,
  addSinglePost,
  uploadFeaturedImage,
  fetchSinglePost,
  fetchFeaturedImage,
  updateSinglePost,
  deleteSinglePost
};