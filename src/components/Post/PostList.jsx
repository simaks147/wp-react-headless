import AddPostModal from '../Modal/AddPostModal';
import EditPostModal from '../Modal/EditPostModal';
import { useState, useEffect } from 'react';
import { fetchPosts, fetchCategories, fetchFeatureImages, deleteSinglePost } from '../../api';

const PostList = () => {
  const [addPostModalFlag, setAddPostModalFlag] = useState(false);
  const [editPostModalFlag, setEditPostModalFlag] = useState(false);
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState({});
  const [featureImages, setFeatureImages] = useState({});
  const [selectedPostId, setSelectedPostId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const posts = await fetchPosts();
    const categories = await fetchCategories();
    const featureImages = await fetchFeatureImages(posts);

    setPosts(posts);
    setCategories(categories);
    setFeatureImages(featureImages);
  };

  const deletePost = async (postId) => {
    if (confirm('Are you sure you want to delete this post?')) {
      await deleteSinglePost(postId);
      setPosts(prevPosts => prevPosts.filter(post => post.id !== postId));
    }
  };

  const toggleAddPostModal = () => {
    setAddPostModalFlag(!addPostModalFlag);
  };

  const toggleEditPostModal = (postId) => {
    setEditPostModalFlag(!editPostModalFlag);
    setSelectedPostId(postId);
  };

  const getPostStatusBtn = (status) => {
    let btnBgColor = '';

    switch (status) {
      case 'publish':
        btnBgColor = 'bg-green-500';
        break;
      case 'draft':
        btnBgColor = 'bg-orange-500';
        break;
      case 'trash':
        btnBgColor = 'bg-red-500';
        break;
    }

    const className = `border px-4 py-2 text-white ${btnBgColor}`;

    return <button className={className}>{status}</button>;
  };

  return (
    <div className="container mx-auto p-4">
      <div className="loader"></div>

      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Posts</h1>
        <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={toggleAddPostModal}>Add Post</button>
      </div>

      <table className="table-auto w-full">
        <thead>
          <tr>
            <th className="px-4 py-2">ID</th>
            <th className="px-4 py-2">Title</th>
            <th className="px-4 py-2">Status</th>
            <th className="px-4 py-2">Category</th>
            <th className="px-4 py-2">Featured Image</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {
            posts.map((post) => (
              <tr className="text-center" key={post.id}>
                <td className="border px-4 py-2">{post.id}</td>
                <td className="border px-4 py-2">{post.title.rendered}</td>
                <td className="border px-4 py-2">
                  {getPostStatusBtn(post.status)}
                </td>
                <td className="border px-4 py-2">
                  {categories[post.categories?.[0]] || 'No category'}
                </td>
                <td className="border px-4 py-2">
                  <img src={featureImages[post.id]} alt="Featured" className="w-16 h-16 object-cover" />
                </td>
                <td className="border px-4 py-2">
                  <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-3 rounded mr-2" onClick={() => toggleEditPostModal(post.id)}>Edit</button>
                  <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded" onClick={() => deletePost(post.id)}>Delete</button>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>

      {addPostModalFlag && <AddPostModal handleCloseEvent={toggleAddPostModal} handleSetPosts={setPosts} categories={categories} />}
      {editPostModalFlag && <EditPostModal handleCloseEvent={toggleEditPostModal} postId={selectedPostId} categories={categories} handleSetPosts={setPosts} />}
    </div>
  );
};

export default PostList;