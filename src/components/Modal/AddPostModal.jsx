import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { useState } from 'react';
import { fetchPosts, addSinglePost, uploadFeaturedImage } from '../../api';

const AddPostModal = ({ handleCloseEvent, handleSetPosts, categories }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [editorContent, setEditorContent] = useState('');
  const [featuredImage, setFeaturedImage] = useState(null);
  const [status, setStatus] = useState('');

  const postData = {
    title,
    categories: [category],
    content: editorContent,
    featured_media: null,
    status
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let featuredImageId = null;

    if (featuredImage) {
      featuredImageId = await uploadFeaturedImage(featuredImage);
      postData.featured_media = featuredImageId;
    }

    await addSinglePost(postData);

    handleCloseEvent();

    const posts = await fetchPosts();
    handleSetPosts(posts);
  };

  return (
    <div className="modal" id="addPostModal">
      <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
        <div className="bg-white p-6 rounded-lg shadow-lg w-1/2 relative">
          <div className="loader"></div>
          <h2 className="text-2xl mb-4">Add New Post</h2>
          <form>
            <div className="grid grid-cols-2 gap-4">
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Title</label>
                <input
                  type="text"
                  className="border border-gray-300 rounded w-full p-2"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Category</label>
                <select
                  className="border border-gray-300 rounded w-full p-2"
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">Select Category</option>
                  {
                    Object.entries(categories).map(([key, value]) => (
                      <option key={key} value={key}>{value}</option>
                    ))
                  }
                </select>
              </div>

              <div className="mb-4 col-span-2">
                <label className="block text-sm font-medium mb-2">Content</label>
                <CKEditor editor={ClassicEditor} data={editorContent} onChange={(e, editor) => setEditorContent(editor.getData())} />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Featured Image</label>
                <input
                  type="file"
                  onChange={(e) => setFeaturedImage(e.target.files[0])}
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Status</label>
                <select
                  className="border border-gray-300 rounded w-full p-2"
                  required
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="">- Select -</option>
                  <option value="publish">Publish</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end mt-4">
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
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddPostModal;