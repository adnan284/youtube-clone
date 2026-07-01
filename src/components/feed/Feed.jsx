import './feed.css'
import { Link } from 'react-router-dom'
import { API_KEY, value_convertor } from '../../data'
import { useEffect, useState } from 'react'
import moment from 'moment'

const Feed = ({ category }) => {

    const [data, setData] = useState([])

    useEffect(() => {
        const fetchData = async () => {
            const videoList_url = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=200&regionCode=US&videoCategoryId=${category}&key=${API_KEY}`
            const response = await fetch(videoList_url)
            const data = await response.json()
            setData(data.items)
        }

        fetchData()
    }, [category])

    return (
        <div className="feed">
            {data.map((item, index) => {
                return (
                    <Link key={item.id} to={`video/${item.snippet.categoryId}/${item.id}`} className='card'>
                        <img src={item.snippet.thumbnails.medium.url} />
                        <h2>{item.snippet.title}</h2>
                        <h3>{item.snippet.channelTitle}</h3>
                        <p>{value_convertor(item.statistics.viewCount)} views &bull; {moment(item.snippet.publishedAt).fromNow()}</p>
                    </Link>
                )
            })}
        </div>
    )
}

export default Feed
