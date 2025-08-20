
import { Route, Routes } from 'react-router-dom';
import './App.css';

import Signin from "./Auth/Signin";
import Signup from './Auth/Signup';
import UserCart from './stores/pages/UserCart';
import Products from './stores/components/Products';

// Generalized Pages
import ProductPage from './stores/components/ProductPage';
import ProductSingle from './stores/components/ProductSingle';

// Product Data
import { acData } from './stores/data/ac';
import { computerData } from './stores/data/computers';
import { fridgeData } from './stores/data/fridge';
import { furnitureData } from './stores/data/furniture';
import { kitchenData } from './stores/data/kitchen';
import { menData } from './stores/data/men';
import { mobileData } from './stores/data/mobiles';
import { watchData } from './stores/data/watch';
import { womanData } from './stores/data/woman';
import {speakerData} from './stores/data/speaker';
import {tvData} from './stores/data/tv';
import {booksData} from './stores/data/books'
import HomePage from './stores/pages/Home';
import TermsAndConditions from './stores/pages/TermsAndConditions';
import AboutPage from './stores/pages/About';
import ContactPage from './stores/pages/Contact';
import UserProfile from './stores/pages/Profile';
import SubMenu from './stores/components/SubMenu';

const App = () => {
  return (
    <div>
      <Routes>
        {/* Home */}
        <Route path='/' element={<HomePage/>}/>
        <Route path='/about' element={<AboutPage/>}/>
        <Route path='/contact' element={<ContactPage/>}/>
        <Route path='/products' element={<Products />} />
        <Route path='/profile' element={<UserProfile/>}/>
        <Route path='/termsandconditions' element={<TermsAndConditions/>}/>

        {/* Category Pages */}
        <Route path='/ac' element={<><ProductPage title="Air Conditioners" data={acData} brandKey="company" routePrefix="ac" /></>} />
        <Route path='/computers' element={<ProductPage title="Computers" data={computerData} brandKey="company" routePrefix="computers" />} />
        <Route path='/fridge' element={<ProductPage title="Fridges" data={fridgeData} brandKey="brand" routePrefix="fridge" />} />
        <Route path='/furniture' element={<ProductPage title="Furniture" data={furnitureData} brandKey="brand" routePrefix="furniture" />} />
        <Route path='/kitchen' element={<ProductPage title="Kitchen Items" data={kitchenData} brandKey="brand" routePrefix="kitchen" />} />
        <Route path='/men' element={<ProductPage title="Men's Wear" data={menData} brandKey="brand" routePrefix="men" />} />
        <Route path='/mobiles' element={<ProductPage title="Mobiles" data={mobileData} brandKey="company" routePrefix="mobiles" />} />
        <Route path='/watch' element={<ProductPage title="Watches" data={watchData} brandKey="brand" routePrefix="watch" />} />
        <Route path='/woman' element={<ProductPage title="Women's Wear" data={womanData} brandKey="brand" routePrefix="woman" />} />
        <Route path='/speaker' element={<ProductPage title="Speakers" data={speakerData} brandKey="brand" routePrefix="speaker" />} />
        <Route path='/tv' element={<ProductPage title="TV's" data={tvData} brandKey="brand" routePrefix="tv" />} />
        <Route path='/book' element={<ProductPage title="Books" data={booksData} brandKey="category" routePrefix="book" />} />
        {/* Single Product Pages */}
        <Route path='/ac/:id' element={<ProductSingle data={acData} brandKey="company" />} />
        <Route path='/computers/:id' element={<ProductSingle data={computerData} brandKey="company" />} />
        <Route path='/fridge/:id' element={<ProductSingle data={fridgeData} brandKey="brand" />} />
        <Route path='/furniture/:id' element={<ProductSingle data={furnitureData} brandKey="brand" />} />
        <Route path='/kitchen/:id' element={<ProductSingle data={kitchenData} brandKey="brand" />} />
        <Route path='/men/:id' element={<ProductSingle data={menData} brandKey="brand" />} />
        <Route path='/mobiles/:id' element={<ProductSingle data={mobileData} brandKey="company" />} />
        <Route path='/watch/:id' element={<ProductSingle data={watchData} brandKey="brand" />} />
        <Route path='/woman/:id' element={<ProductSingle data={womanData} brandKey="brand" />} />
        <Route path='/book/:id' element={<ProductSingle data={booksData} brandKey="brand" />} />
        <Route path='/speaker/:id' element={<ProductSingle data={speakerData} brandKey="brand" />} />
        <Route path='/tv/:id' element={<ProductSingle data={tvData} brandKey="category" />} />
        {/* Auth & Cart */}
        <Route path='/signup' element={<Signup />} />
        <Route path='/signin' element={<Signin />} />
        <Route path='/cart' element={<UserCart />} />

      </Routes>
    </div>
  );
};

export default App;
