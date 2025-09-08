import axios from 'axios';
import '../styles/reels.css'
import ReelFeed from '../components/ReelFeed'
import { useEffect, useState } from 'react';

// Reels-like full screen vertical feed.
// Assumptions:
// - Videos array contains src, description and storeId.
// - Overlay (description + Visit store button) appears near the top of the video.
// - Description is truncated to two lines using CSS line-clamp.
// - Videos autoplay when they become the active snap item via IntersectionObserver.

export default function HomePage() {
   const [ videos, setVideos ] = useState([])
    // Autoplay behavior is handled inside ReelFeed

    useEffect(() => {
    axios.get("https://zomato-stackup-backend.onrender.com/api/food", { withCredentials: true })
            .then(response => {

                console.log(response.data);

                setVideos(response.data.foodItems)
            })
            .catch(() => { /* noop: optionally handle error */ })
    }, [])

    // Using local refs within ReelFeed; keeping map here for dependency parity if needed

    async function likeVideo(item) {

    const response = await axios.post("https://zomato-stackup-backend.onrender.com/api/food/like", { foodId: item._id }, {withCredentials: true})

        if(response.data.like){
            console.log("Video liked");
            setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, likeCount: v.likeCount + 1 } : v))
        }else{
            console.log("Video unliked");
            setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, likeCount: v.likeCount - 1 } : v))
        }
        
    }

    async function saveVideo(item) {
    const response = await axios.post("https://zomato-stackup-backend.onrender.com/api/food/save", { foodId: item._id }, { withCredentials: true })
        
        if(response.data.save){
            setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, savesCount: v.savesCount + 1 } : v))
        }else{
            setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, savesCount: v.savesCount - 1 } : v))
        }
    }

    return (
        <ReelFeed
            items={videos}
            onLike={likeVideo}
            onSave={saveVideo}
            emptyMessage="No videos available."
        />
    )
}
