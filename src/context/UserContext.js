import React, { createContext, useContext, useReducer } from 'react';
import axios from 'axios';

const UserContext = createContext();

const userReducer = (state, action) => {
  switch (action.type) {
    case 'SET_USERS':
      return { ...state, users: action.payload };
    case 'ADD_USER':
      return { ...state, users: [action.payload, ...state.users] };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }
};

const initialState = {
  users: [],
  loading: false,
  error: null
};

// Indian names data
const indianNames = [
  'Aarav Patel', 'Aditi Sharma', 'Aryan Singh', 'Divya Kumar', 'Ishaan Gupta',
  'Kavya Reddy', 'Mohit Verma', 'Neha Joshi', 'Rahul Malhotra', 'Priya Agarwal',
  'Rohan Mehta', 'Sneha Iyer', 'Vikram Choudhury', 'Ananya Das', 'Arjun Rao',
  'Sanjana Menon', 'Karan Kapoor', 'Shreya Nair', 'Ravi Pillai', 'Pooja Banerjee'
];

// Indian companies data
const indianCompanies = [
  'Tata Consultancy Services', 'Infosys Technologies', 'Wipro Limited', 'HCL Technologies',
  'Tech Mahindra', 'Reliance Industries', 'Aditya Birla Group', 'Bharti Airtel',
  'Larsen & Toubro', 'ICICI Bank', 'State Bank of India', 'HDFC Bank',
  'Axis Bank', 'Mahindra & Mahindra', 'ITC Limited', 'Sun Pharmaceutical',
  'Oil and Natural Gas Corporation', 'Coal India', 'NTPC Limited', 'Bajaj Auto'
];

// Indian catchphrases
const indianCatchphrases = [
  'Empowering digital India', 'Building a better tomorrow', 'Innovation for growth',
  'Quality first approach', 'Customer-centric solutions', 'Transforming businesses',
  'Excellence in service', 'Leading with integrity', 'Creating value together',
  'Driving digital transformation', 'Future-ready solutions', 'Growth through innovation'
];

// Indian business descriptions
const indianBusinesses = [
  'IT services and consulting', 'Software development solutions', 'Digital transformation services',
  'Banking and financial services', 'Telecommunications provider', 'Automobile manufacturing',
  'Pharmaceutical research and development', 'Energy and power solutions', 'Consumer goods manufacturing',
  'E-commerce retail platform', 'Healthcare services', 'Education technology solutions'
];

// Indian cities with postal codes
const indianCities = [
  { city: 'Mumbai', zipcode: '400001', lat: '19.0760', lng: '72.8777' },
  { city: 'Delhi', zipcode: '110001', lat: '28.7041', lng: '77.1025' },
  { city: 'Bangalore', zipcode: '560001', lat: '12.9716', lng: '77.5946' },
  { city: 'Chennai', zipcode: '600001', lat: '13.0827', lng: '80.2707' },
  { city: 'Kolkata', zipcode: '700001', lat: '22.5726', lng: '88.3639' },
  { city: 'Hyderabad', zipcode: '500001', lat: '17.3850', lng: '78.4867' },
  { city: 'Pune', zipcode: '411001', lat: '18.5204', lng: '73.8567' },
  { city: 'Ahmedabad', zipcode: '380001', lat: '23.0225', lng: '72.5714' },
  { city: 'Jaipur', zipcode: '302001', lat: '26.9124', lng: '75.7873' },
  { city: 'Lucknow', zipcode: '226001', lat: '26.8467', lng: '80.9462' }
];

// Indian street names
const indianStreets = [
  'MG Road', 'Brigade Road', 'Commercial Street', 'Church Street', 'Juhu Tara Road',
  'Linking Road', 'Hill Road', 'Colaba Causeway', 'Marine Drive', 'Nehru Place',
  'Connaught Place', 'Janpath', 'Hauz Khas Village', 'GK M Block Market', 'South Extension'
];

const transformToIndianFormat = (users) => {
  return users.map((user, index) => {
    const cityData = indianCities[index % indianCities.length];
    const streetIndex = index % indianStreets.length;
    
    return {
      ...user,
      id: index + 1,
      name: indianNames[index % indianNames.length],
      email: user.email.replace(/@.*$/, `@${indianCompanies[index % indianCompanies.length].toLowerCase().replace(/\s+/g, '')}.in`),
      phone: `+91 ${9}${index.toString().padStart(2, '0')}${7}${index.toString().padStart(2, '0')} ${index.toString().padStart(4, '0')}`,
      website: `${user.username.toLowerCase()}.in`,
      company: {
        name: indianCompanies[index % indianCompanies.length],
        catchPhrase: `"${indianCatchphrases[index % indianCatchphrases.length]}"`,
        bs: indianBusinesses[index % indianBusinesses.length]
      },
      address: {
        street: `${streetIndex + 1}${String.fromCharCode(65 + (index % 5))}, ${indianStreets[streetIndex]}`,
        suite: `Suite ${(index % 10) + 1}${String.fromCharCode(65 + (index % 3))}`,
        city: cityData.city,
        zipcode: cityData.zipcode,
        geo: {
          lat: cityData.lat,
          lng: cityData.lng
        }
      }
    };
  });
};

export const UserProvider = ({ children }) => {
  const [state, dispatch] = useReducer(userReducer, initialState);

  const fetchUsers = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/users');
      const indianUsers = transformToIndianFormat(response.data);
      dispatch({ type: 'SET_USERS', payload: indianUsers });
      dispatch({ type: 'SET_ERROR', payload: null });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const addUser = (user) => {
    const randomIndex = Math.floor(Math.random() * indianNames.length);
    const cityData = indianCities[randomIndex % indianCities.length];
    
    const newUser = {
      id: Math.max(...state.users.map(u => u.id)) + 1,
      name: user.name,
      username: user.username.toLowerCase().replace(/\s+/g, ''),
      email: user.email,
      phone: user.phone,
      website: `${user.username.toLowerCase().replace(/\s+/g, '')}.in`,
      company: {
        name: user.companyName,
        catchPhrase: `"${indianCatchphrases[randomIndex % indianCatchphrases.length]}"`,
        bs: indianBusinesses[randomIndex % indianBusinesses.length]
      },
      address: {
        street: `${randomIndex + 1}${String.fromCharCode(65 + (randomIndex % 5))}, ${indianStreets[randomIndex % indianStreets.length]}`,
        suite: `Suite ${(randomIndex % 10) + 1}${String.fromCharCode(65 + (randomIndex % 3))}`,
        city: cityData.city,
        zipcode: cityData.zipcode,
        geo: {
          lat: cityData.lat,
          lng: cityData.lng
        }
      }
    };
    dispatch({ type: 'ADD_USER', payload: newUser });
  };

  return (
    <UserContext.Provider value={{
      users: state.users,
      loading: state.loading,
      error: state.error,
      fetchUsers,
      addUser
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUsers = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUsers must be used within a UserProvider');
  }
  return context;
};