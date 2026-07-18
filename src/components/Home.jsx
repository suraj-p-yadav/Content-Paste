import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { addToPastes, updateToPastes } from '../redux/pasteSlice';
import "./Home.css"
const Home = () => {
    const [title, setTitle] = useState('');
    const [value, setValue] = useState('');
    const [searchParams, setSearchParams] = useSearchParams();
    const pasteId = searchParams.get("pasteId");

    const allPastes = useSelector((state) => state.paste.pastes);
    useEffect(() => {
        if (pasteId) {
            console.log("pasteId :", pasteId);
            console.log("allPastes: ", allPastes);
            const paste = allPastes.find((p) => p._id === pasteId);
            setTitle(paste.title);
            setValue(paste.content);
        }
    }, [pasteId])

    const dispatch = useDispatch();
    function createPaste() {
        const paste = {
            title: title,
            content: value,
            _id: pasteId ||
                Date.now().toString(36),
            createdAt: new Date().toISOString(),
        }

        if (pasteId) {
            //update
            dispatch(updateToPastes(paste));
        }
        else {
            //create
            dispatch(addToPastes(paste));
        }

        //after creation and updation
        setValue('');
        setTitle('');
        setSearchParams({});
    }

    return (
        <div id='home-container'>
            <div
                className=' flex flex-row gap-7 place-content-between container'>
                <input
                    id='input'
                    className='p-2 rounded-xl border-2 pl-4 mt-2'
                    type='text'
                    placeholder='Enter the title here'
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <button
                    id='enter-btn'
                    onClick={createPaste}
                    className='p-2 rounded-xl hover:bg-gray-100 hover:text-black text-white bg-gray-400 border-2 mt-2 '
                >
                    {
                        pasteId ? "Update My Paste" : "Create MyPaste"
                    }
                </button>
            </div>
            <div id='content-container' className='mt-4'>
                <textarea
                    id='content-container'
                    className='p-2 pl-4 rounded-xl border-2 mt-2 '
                    value={value}
                    placeholder='Enter the content'
                    onChange={(e) => setValue(e.target.value)}
                    rows={20}
                />
            </div>
        </div>
    )
}

export default Home