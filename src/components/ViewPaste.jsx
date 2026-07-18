import React from 'react'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom'
import "./Home.css"

const ViewPaste = () => {

    const {id} = useParams();
    const allPastes = useSelector((state) => state.paste.pastes);
    const paste = allPastes.filter((p) => p._id ===id )[0];
    console.log("Final paste :", paste)
    return (
        <div id='home-container'>
            <div className='flex flex-row gap-7 place-content-between '>
                <input
                    id='view-input'
                    className='p-2 rounded-xl border-2 pl-4 mt-2'
                    type='text'
                    placeholder='Enter the title here'
                    value={paste.title}
                    disabled
                    onChange={(e) => setTitle(e.target.value)}
                />
                {/* <button
                    onClick={(createPaste)}
                    className='p-2 rounded-xl border-2 mt-2 '
                >
                    {
                        pasteId ? "Update My Paste" : "Create MyPaste"
                    }
                </button> */}
            </div>
            <div className='mt-4'>
                <textarea 
                    id='content-container'
                    className='p-2 pl-4 rounded-xl border-2 mt-2 '
                    value={paste.content}
                    placeholder='Enter the content'
                    disabled
                    onChange={(e) => setValue(e.target.value)}
                    rows={20}
                />
            </div>
        </div>
    )
}

export default ViewPaste