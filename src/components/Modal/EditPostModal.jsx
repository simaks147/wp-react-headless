import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { useState, useEffect } from 'react';
import { fetchFeaturedImage, fetchPosts, fetchSinglePost, updateSinglePost, uploadFeaturedImage } from '../../api';

const EditPostModal = ({ handleCloseEvent, postId, categories, handleSetPosts }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [editorContent, setEditorContent] = useState('');
  const [status, setStatus] = useState('');
  const [featuredImage, setFeaturedImage] = useState(null);
  const [featuredImageUrl, setFeaturedImageUrl] = useState(null);
  const [featuredImageId, setFeaturedImageId] = useState(null);

  const postData = {
    title,
    categories: [category],
    content: editorContent,
    featured_media: featuredImageId,
    status
  };

  useEffect(() => {
    (async () => {
      const post = await fetchSinglePost(postId);

      setTitle(post.title.rendered);
      setCategory(post.categories[0]);
      setEditorContent(post.content.rendered);
      setStatus(post.status);

      if (post.featured_media) {
        setFeaturedImageUrl(await fetchFeaturedImage(post.featured_media));
        setFeaturedImageId(post.featured_media);
      }
    })();
  }, [postId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (featuredImage) {
      const featuredImageId = await uploadFeaturedImage(featuredImage);
      postData.featured_media = featuredImageId;
    }

    await updateSinglePost(postId, postData);

    handleCloseEvent();

    const posts = await fetchPosts();
    handleSetPosts(posts);
  };

  return (
    <div className="modal" id="editPostModal">
      <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
        <div className="bg-white p-6 rounded-lg shadow-lg w-1/2 relative">
          <div className="loader"></div>
          <h2 className="text-2xl mb-4">Edit Post</h2>
          <form>
            <div className="mb-4 flex space-x-4">
              <div className="flex-1">
                <label className="block text-sm font-medium mb-2">Title</label>
                <input
                  type="text"
                  className="border border-gray-300 rounded w-full p-2"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium mb-2">Category</label>
                <select
                  className="border border-gray-300 rounded w-full p-2"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                >
                  <option value="">Select Category</option>
                  {
                    Object.entries(categories).map(([key, value]) => (
                      <option key={key} value={key}>{value}</option>
                    ))
                  }
                </select>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Content</label>
              <CKEditor editor={ClassicEditor} data={editorContent} onChange={(e, editor) => setEditorContent(editor.getData())} res />
            </div>

            <div className="mb-4 flex space-x-4">
              <div className="flex-1">
                <label className="block text-sm font-medium mb-2">Featured Image</label>
                <input
                  type="file"
                  onChange={(e) => {
                    setFeaturedImage(e.target.files[0]);
                    setFeaturedImageUrl(URL.createObjectURL(e.target.files[0]));
                  }}
                />
                <br /><br />
                <img src={featuredImageUrl} alt="Featured" className="w-[120px]" />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium mb-2">Status</label>
                <select
                  className="border border-gray-300 rounded w-full p-2"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  required
                >
                  <option value="publish">Publish</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleCloseEvent}
                type="button"
                className="bg-gray-500 text-white px-4 py-2 rounded mr-2"
              >
                Cancel
              </button>
              <button
                type="submit"
                onClick={handleSubmit}
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >
                Update
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditPostModal;