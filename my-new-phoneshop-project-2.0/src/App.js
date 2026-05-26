import React from 'react';
import './App.css';
import Header from './components/Header';
import Items from './components/Items';
import Filter from './components/Filter';
import ShowFullItem from './components/ShowFullItem';
import ItemList from './components/ItemList';
import User from './components/User';
import Admin from './components/Admin';
import Infocarusel from './components/Infocarusel';
import SliderItems from './components/SliderItems';
import Admin2 from './components/Admin2';


class App extends React.Component {
  
  constructor(props){
    super(props)
    this.state = {
      data: null,
      carts : [],
      likes : [],
      filteredItems : [],
      caruselimg: ['sale70procents.webp', 'samsung.png', 'saletradein.webp', 'sale15pro.webp'],
      items : [],
      showFullItem: false,
      logWindowVisible: false,
      addWindow: false,
      signWindowVisible: false,
      fullItem: {},
      searchQuery: '',
      isAdmin: false,
      isLogged: false,
      users: [
        {
          name: 'Arman',
          email: 'arman@user.com',
          password: '123'
        },{
          name: 'Dima',
          email: 'dimon@user.com',
          password: '456'
        }
      ],
      admins: [
        {
          name: 'Admin1',
          email: 'admin1@a.com',
          password: 'admin1'
        },{
          name: 'Admin2',
          email: 'admin2@a.com',
          password: 'admin2'
        }
      ]
    }
    this.AddToCart = this.AddToCart.bind(this)
    this.DelCart = this.DelCart.bind(this)
    this.AddToLikes = this.AddToLikes.bind(this)
    this.DelLikes = this.DelLikes.bind(this)
    this.handleFilterChange = this.handleFilterChange.bind(this)
    this.onShowItem = this.onShowItem.bind(this)
    this.offShowItem = this.offShowItem.bind(this)
    this.handleAddReview = this.handleAddReview.bind(this)
    this.toggleLogWindow = this.toggleLogWindow.bind(this)
    this.toggleSignWindow = this.toggleSignWindow.bind(this)
    this.isAdminf = this.isAdminf.bind(this)
    this.isLoggedf = this.isLoggedf.bind(this)
    this.addUser = this.addUser.bind(this)
    this.toggleAddWindow = this.toggleAddWindow.bind(this)
    this.isExitf = this.isExitf.bind(this)
    this.deleteItem = this.deleteItem.bind(this)
    this.addItem = this.addItem.bind(this)

  }
  componentDidMount(){
  fetch('http://localhost:5000/products')
    .then(res => res.json())
    .then(items => {
      const newItems = items.map(item => ({
        ...item,
        id: item._id // 👈 добавляем id
      }));
      this.setState({ items: newItems });
    });
}



  toggleLogWindow() {
    this.setState(prevState => ({
      logWindowVisible: !prevState.logWindowVisible,
      signWindowVisible: false,
      
    }), ()=>{ console.log(this.state.signWindowVisible, this.state.logWindowVisible)});
  }
  toggleSignWindow() {
    this.setState(prevState => ({
      signWindowVisible: !prevState.signWindowVisible,
      logWindowVisible: false,
    }), ()=>{ console.log(this.state.signWindowVisible, this.state.logWindowVisible)});
  }
  toggleAddWindow() {
    this.setState(prevState => ({
      addWindow: !prevState.addWindow
    }));
  }

  isAdminf(item) {
    this.setState({ isAdmin: item })
  }
  isLoggedf() {
    this.setState({ isLogged: true })
  }
  isExitf() {
    this.setState({ isLogged: false, isAdmin: false })
  }
  addItem = (newItem) => {
    const itemWithId = { ...newItem, id: newItem._id };
    this.setState(prevState => ({
      items: [...prevState.items, itemWithId]
    }));
  }
addUser(newUser) {
  this.setState(prevState => ({
    users: [...prevState.users, newUser]
  }))
}


  handleSearchChange = (searchQuery) => {
    this.setState({ searchQuery });
  };
  render(){
    const { data } = this.state;
    const { items, searchQuery } = this.state;
    const filteredItems = items.filter(item =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
     
    
    return (
      <div className="App">
        <Header 
          toggleAddWindow={this.toggleAddWindow}
          isAdmin={this.state.isAdmin}
          logWindowVisible={this.state.logWindowVisible} 
          signWindowVisible={this.state.signWindowVisible} 
          toggleLogWindow={this.toggleLogWindow} 
          toggleSignWindow={this.toggleSignWindow} 
          onSearchChange={this.handleSearchChange} 
          items={this.state.items} 
          DelCart={this.DelCart} 
          carts ={this.state.carts} 
          DelLikes={this.DelLikes} 
          likes ={this.state.likes}
          isLogged={this.state.isLogged}
          isExitf={this.isExitf}
        />
        <User
            closeWindows={this.toggleLogWindow}            
            logWindowVisible={this.state.logWindowVisible}
            signWindowVisible={this.state.signWindowVisible}
            toggleLogWindow={this.toggleLogWindow}
            toggleSignWindow={this.toggleSignWindow}
            isAdminf={this.isAdminf}
            isLoggedf={this.isLoggedf}
            users={this.state.users}
            admins={this.state.admins}
            addUser={this.addUser}
        />
      <Infocarusel caruselimg={this.state.caruselimg} />
      {/* <SliderItems onShowItem={this.onShowItem} items={this.state.items}/> */}

      {this.state.addWindow && <Admin isAdmin={this.state.isAdmin} items={this.state.items} addItem={this.addItem} />}
      {this.state.addWindow && <Admin2 isAdmin={this.state.isAdmin} items={this.state.items} addItem={this.addItem} />}

        {this.state.searchQuery.length >=1 && <ItemList onShowItem={this.onShowItem} items={filteredItems} />}
        <Filter onFilterChange={(filters) => this.handleFilterChange(filters)} />
        <Items deleteItem={this.deleteItem} isAdmin={this.state.isAdmin}  onShowItem={this.onShowItem} AddToCart={this.AddToCart} AddToLikes={this.AddToLikes} items={this.state.filteredItems.length > 0 ? this.state.filteredItems : this.state.items } handleAddReview={this.handleAddReview}/>
        {this.state.showFullItem && <ShowFullItem offShowItem={this.offShowItem} handleAddReview={this.handleAddReview} onShowItem={this.onShowItem} AddToCart={this.AddToCart} AddToLikes={this.AddToLikes} item={this.state.fullItem}/>}
        
        

      </div>
    );
  }
  handleAddReview(itemId, newReview) {
    this.setState(prevState => ({
        items: prevState.items.map(item => {
            if (item.id === itemId) {
                return {
                    ...item,
                    review: [...item.review, newReview]
                };
            }
            return item;
        })
    }))
}

  onShowItem(item){
    this.setState({fullItem: item})
    this.setState({showFullItem: !this.state.showFullItem})
  }
  offShowItem(){
    this.setState({showFullItem: !this.state.showFullItem})
  }
  DelCart(id){
    this.setState({carts: this.state.carts.filter(el => el.id !== id)})
  }
  deleteItem = (id) => {
    fetch(`http://localhost:5000/products/${id}`, { method: 'DELETE' })
      .then(() => {
        this.setState({items: this.state.items.filter(el => el.id !== id)});
      })
      .catch(error => console.error('Error deleting item:', error));
  };

  AddToCart(item){
    let isinarr = false
    this.state.carts.forEach(el => {
      if(el.id === item.id)
        isinarr = true
    })
    if(!isinarr)
      this.setState({carts: [...this.state.carts, item]})
  }
  
  DelLikes(id){
    this.setState({likes: this.state.likes.filter(el => el.id !== id)})
  }

  AddToLikes(item){
    let isinarr = false
    this.state.likes.forEach(el => {
      if(el.id === item.id)
        isinarr = true
    })
    if(!isinarr)
      this.setState({likes: [...this.state.likes, item]})
  }

  handleFilterChange(filters) {
    const { priceRange, selectedRAM, selectedMemory, selectedOS, selectedDisplay, selectedDiagonal, selectedBattery, selectedType } = filters;
  
    const filteredItems = this.state.items.filter(item => {
      const priceInRange = item.price >= priceRange[0] && item.price <= priceRange[1];
      const ramMatch = selectedRAM === "all" || item.specs.memory.some(memoryOption => memoryOption === selectedRAM);
      const memoryMatch = selectedMemory === "all" || item.specs.memory.some(memoryOption => memoryOption === selectedMemory);
      const OSMatch = selectedOS === "all" || item.specs.OS === selectedOS;
      const typeMatch = selectedType === "all" || item.type === selectedType;
      const displayMatch = selectedDisplay === "all" || (Array.isArray(item.specs.display) && item.specs.display.includes(selectedDisplay));
      const diagonalMatch = selectedDiagonal === "all" || (selectedDiagonal === "<6.0" && item.specs.display[3] < 6.0) || (selectedDiagonal === "<7.0" && item.specs.display[3] < 7.0) || (selectedDiagonal === ">7.0" && item.specs.display[3] > 7.0);
      const batteryMatch = selectedBattery === "all" || (selectedBattery === "<3000" && item.specs.battery < 3000) || (selectedBattery === "<4500" && item.specs.battery < 4500) || (selectedBattery === ">4500" && item.specs.battery > 4500);
  
      return priceInRange && ramMatch && memoryMatch && OSMatch && displayMatch && diagonalMatch && batteryMatch && typeMatch;
    });
  
    this.setState({ filteredItems });
    
  }
}

export default App;
