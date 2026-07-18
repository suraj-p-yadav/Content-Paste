import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPastes } from '../redux/pasteSlice';
import toast from 'react-hot-toast';
import { NavLink } from 'react-router-dom';
import "./Home.css"

const Paste = () => {

    const pastes = useSelector((state) => state.paste.pastes);
    const [searchTerm, setSearchTerm] = useState('');
    console.log(pastes);
    const dispatch = useDispatch();

    const filteredData = pastes.filter(
        (paste) => paste.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    function handleDelete(pasteId) {
        dispatch(removeFromPastes(pasteId));
    }

    const handleShare = async (paste) => {
        const shareUrl = `${window.location.origin}/pastes/${paste._id}`;

        if (navigator.share) {
            try {
                await navigator.share({
                    title: paste.title,
                    text: paste.content,
                    url: shareUrl,
                });
            } catch (err) {
                console.log(err);
            }
        } else {
            navigator.clipboard.writeText(shareUrl);
            toast.success("Link copied to clipboard");
        }
    };

    return (
        <div >
            <input
                id='paste-search'
                className=' p-2 rounded-xl border-2 pl-4 mt-4  '
                type='text'
                placeholder='Search'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div id='paste-container'>
            <div className='pt-3 border lex flex-col m-8'>
                <h1 className='font-bold'>All Paste</h1>
                {
                    filteredData.length > 0 &&
                    filteredData.map(
                        (paste) => {
                            return (
                                <div className=''>
                                    <div className='border m-8'>
                                        <div className='  '>
                                            <div className=' border p-2'>
                                                <div >
                                                    <h2>{paste.title}</h2>
                                                </div>
                                                <div className='min-h-50 mt-6 text-gray-300'>
                                                    {paste.content}
                                                </div>
                                            </div>
                                            <div className='flex gap-2 border-b p-3 w-full  place-content-center'>
                                                <button
                                                    className=' text-white hover:text-black hover:bg-gray-100 bg-gray-400 border rounded-2xl pl-2 pr-2'
                                                >
                                                    <NavLink to={`/?pasteId=${paste._id}`}
                                                    >
                                                        Edit
                                                    </NavLink>
                                                </button>
                                                <button
                                                    className=' text-white hover:text-black hover:bg-gray-100 bg-gray-400 border rounded-2xl pl-2 pr-2'
                                                >
                                                    <NavLink to={`/pastes/${paste?._id}`}>
                                                        View
                                                    </NavLink>
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        navigator.clipboard.writeText(paste?.content)
                                                        toast.success("Copie to Clipboard")
                                                    }}
                                                    className=' text-white hover:text-black hover:bg-gray-100 bg-gray-400 border rounded-2xl pl-2 pr-2'
                                                >Copy</button>
                                                <button
                                                    onClick={() => handleDelete(paste?._id)}
                                                    className='border hover:bg-gray-100 text-white hover:text-black bg-gray-400 rounded-2xl pl-2 pr-2'>
                                                    Delete
                                                </button>
                                                <button
                                                    onClick={()=>handleShare(paste)}
                                                    className='border hover:bg-gray-100 hover:text-black  text-white bg-gray-400 rounded-2xl pl-2 pr-2'>
                                                    Share
                                                </button>
                                            </div>
                                        </div>
                                        <div className='p-2 text-gray-500'>
                                            {paste.createdAt}
                                        </div>
                                    </div>
                                </div>
                            )
                        }
                    )
                }
            </div>
            </div>
        </div>
    )
}

export default Paste