import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


import Navbar from "./components/Navbar.js";
import React, { Component } from 'react'
import News from './components/News.js';
import LoadingBar from 'react-top-loading-bar'

export default class App extends Component {
  pageSize = 15;
  apiKey = "daaa4588020d45cc9d9ed64f40ccfd38";
  state = {
    progress:0
  }
  setProgress= (progress)=>{
    this.setState({progress:progress})
  }
  render() {
    return (      
       <div>
        <Router>
        <LoadingBar
        height={2}
        color='red'
        progress={this.state.progress}
      
      />
       <Navbar/>
      
       <Routes>
       <Route exact path='/' element={ <News apiKey={this.apiKey} setProgress={this.setProgress} key="general" pageSize={this.pageSize} category='general'/>}/>
       <Route exact path='/business' element={ <News apiKey={this.apiKey} setProgress={this.setProgress} key="business" pageSize={this.pageSize} category='business'/>}/>
       <Route exact path='/entertainment' element={ <News apiKey={this.apiKey} setProgress={this.setProgress} key="entertainment" pageSize={8} category='entertainment'/>}/>
       <Route exact path='/health' element={ <News apiKey={this.apiKey} setProgress={this.setProgress} key="health" pageSize={this.pageSize} category='health'/>}/>
       <Route exact path='/science' element={ <News apiKey={this.apiKey} setProgress={this.setProgress} key="science" pageSize={this.pageSize} category='science'/>}/>
       <Route exact path='/sports' element={ <News apiKey={this.apiKey} setProgress={this.setProgress} key="sports" pageSize={this.pageSize} category='sports'/>}/>
       <Route exact path='/technology' element={ <News apiKey={this.apiKey} setProgress={this.setProgress} key="technology" pageSize={this.pageSize} category='technology'/>}/> 
      </Routes>
       </Router>
      </div>
    )
  }
}

