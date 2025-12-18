
import React from 'react';
import {Link} from 'react-router-dom';

import Header from '../components/Header';
import Navigation from '../components/Navigation';
import Button from '../components/Button';
import {useQuery, gql} from '@apollo/client';
import ReactMarkdown from 'react-markdown';
import NoteFeed from '../components/NoteFeed';



const GET_NOTES = gql`
    query NoteFeed($cursor:String){
        noteFeed(cursor:$cursor){
            cursor
            hasNextPage
            notes{
                id
                createdAt
                content
                favoriteCount
                author{
                    username
                    id
                    avatar
                }
            }
        }
    }
`;  
            
const Home = () => {

    const {data, loading, error, fetchMore} = useQuery(GET_NOTES);
    
    if(loading) return <p>Loading...</p>;
    
    if(error) return <p>Error! </p>;
    
    return (
        <React.Fragment>
            <NoteFeed notes={data.noteFeed.notes} />
            {/* only display the load more button if has next page is true */}
            {data.noteFeed.hasNextPage && (
                <Button
                    onClick={()=>
                        fetchMore({
                            variables:{
                                cursor:data.noteFeed.cursor
                            },
                            updateQuery:(previousResult,{fetchMoreResult})=>{
                                return{
                                    noteFeed:{
                                        cursor: fetchMoreResult.noteFeed.cursor,
                                        hasNextPage: fetchMoreResult.noteFeed.hasNextPage,

                                        notes:[
                                            ...previousResult.noteFeed.notes,
                                            ...fetchMoreResult.noteFeed.notes
                                        ],
                                        __typename: 'noteFeed'
                                    }
                                };
                            }
                        })
                    }
                
                
                
                
                >Load more</Button>
            )}
        </React.Fragment>
    );
};

export default Home;

