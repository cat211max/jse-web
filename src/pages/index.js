
import React  from "react";
import Home from './home';
import MyNotes from './mynotes';
import Favorites from './favorites';

import Layout from '../components/Layout';
import NotePage from './note'; 

import SignUp from './signup';
import { useEffect } from "react";

import SignIn from './signin'; 


import { useQuery, gql} from "@apollo/client";

import {BrowserRouter as Router, Route, Redirect} from 'react-router-dom';

import NewNote from "./new";
import EditNote from "./edit";

const PrivateRoute = ({component: Component, ...rest}) => {
    const {loading, error, data } = useQuery(IS_LOGGED_IN);

    if(loading) return <p>Loading...</p>;
    if(error) return <p>Error!</p>;
    return (
        <Route
            {...rest}
            render={props =>
                data.isLoggedIn === true ? (
                    <Component {...props} />
                ) : (
                    <Redirect to={{pathname: '/signin', state: {from: props.location}}} />
                )
            }
        />
    );
};  



const IS_LOGGED_IN =  gql`
    {
        isLoggedIn @client
    }
`;




const Pages = () => {
    return (
        <Router>
            <Layout>
                <Route exact path="/" component={Home} />
                <PrivateRoute path ="/mynotes" component={MyNotes} />
                <PrivateRoute path ="/favorites" component={Favorites} />
                <PrivateRoute path="/new" component={NewNote} /> 
                
                <Route path="/note/:id" component={NotePage} />
                <Route path="/signup" component={SignUp} />
                <Route path="/signin" component={SignIn} />
                <PrivateRoute path="/edit/:id" component={EditNote} />
            </Layout>

        </Router>
    );
};

export default Pages;

