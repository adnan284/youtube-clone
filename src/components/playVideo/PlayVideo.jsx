import './playVideo.css'
import like from '../../assets/like.png'
import dislike from '../../assets/dislike.png'
import share from '../../assets/share.png'
import save from '../../assets/save.png'
import { useEffect, useState, useCallback } from 'react'
import { API_KEY, value_convertor } from '../../data'
import moment from 'moment'
import { useParams } from 'react-router-dom'

const PlayVideo = () => {

    const { videoId } = useParams()

    const [apiData, setApiData] = useState(null)
    const [channelData, setChannelData] = useState(null)
    const [commentData, setCommentData] = useState([]);

    const fetchOtherData = useCallback(async () => {
        if (!apiData) return
        // -------------------------- Channel Data Fetch --------------------------
        const channelData_url = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apiData.snippet.channelId}&key=${API_KEY}`
        await fetch(channelData_url).then(response => response.json()).then(data => setChannelData(data.items[0]))

        // -------------------------- Comment Data Fetch --------------------------
        const comment_url = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&maxResults=200&videoId=${videoId}&key=${API_KEY}`
        await fetch(comment_url).then(response => response.json()).then(data => setCommentData(data.items))

    }, [apiData, videoId])

    useEffect(() => {
        const fetchVideoData = async () => {
            const videoDetails_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`
            const response = await fetch(videoDetails_url)
            const data = await response.json()
            setApiData(data.items[0])
        }

        if (videoId) {
            fetchVideoData()
        }
    }, [videoId])

    useEffect(() => {
        if (apiData) {
            fetchOtherData();
        }
    }, [apiData, fetchOtherData])

    return (
        <div className='play-video'>
            {/* <video src={video1} controls autoPlay muted></video> */}
            <iframe src={`https://www.youtube.com/embed/${videoId}?autoplay=1`} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
            <h3>{apiData ? apiData.snippet.title : 'Title Here...!'}</h3>
            <div className='play-video-info'>
                <p>{apiData ? value_convertor(apiData.statistics.viewCount) : '1k'} Views &bull; {apiData ? moment(apiData.snippet.publishedAt).fromNow() : ''}</p>
                <div>
                    <span><img src={like} />{apiData ? value_convertor(apiData.statistics.likeCount) : ''}</span>
                    <span><img src={dislike} /></span>
                    <span><img src={share} />Share</span>
                    <span><img src={save} />Save</span>
                </div>
            </div>
            <hr />
            <div className="publisher">
                <img src={channelData ? channelData.snippet.thumbnails.default.url : null} />
                <div>
                    <p>{apiData ? apiData.snippet.channelTitle : ''}</p>
                    <span>{channelData ? value_convertor(channelData.statistics.subscriberCount) : ''} Subscribers</span>
                </div>
                <button>Subscribe</button>
            </div>
            <div className="vid-description">
                <p>{apiData ? apiData.snippet.description : ''}</p>
                <hr />
                <h4>{apiData ? value_convertor(apiData.statistics.commentCount) : ''} Comments</h4>
                {commentData.map((item, index) => {
                    return (
                        <div key={index} className="comment">
                            <img src={item.snippet.topLevelComment.snippet.authorProfileImageUrl} />
                            <div>
                                <h3>{(item.snippet.topLevelComment.snippet.authorDisplayName).slice(1)} <span>1 day ago</span></h3>
                                <p>{item.snippet.topLevelComment.snippet.textDisplay}</p>
                                <div className="comment-action">
                                    <img src={like} /> <span>{value_convertor(item.snippet.topLevelComment.snippet.likeCount)}</span>
                                    <img src={dislike} />
                                </div>
                            </div>
                        </div>
                    )
                })}

            </div>
        </div>
    )
}

export default PlayVideo
