import "./App.css";
import JokesApi from "./components/jokesapi";
import DogsApi from "./components/dogsapi";
import RandomUser from "./components/randomuser";
import DictionaryApi from "./components/dictionaryapi";
import FakeProducts from "./components/fakeproducts";
import Posts from "./components/posts";
function App() {
  return (
    <>
      <JokesApi />
      <DogsApi />
      <RandomUser />
      <DictionaryApi />
      <FakeProducts />
      <Posts />
    </>
  );
}

export default App;
