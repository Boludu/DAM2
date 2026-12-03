import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';

import { llocs } from '../data/llocs';

const CLAVE = 'myplaces:lugares';
const PlacesContext = createContext();

export function PlacesProvider({ children }) {
  const [lugares, setLugares] = useState([]);
  const [cargado, setCargado] = useState(false);

  // Al arrancar: leer lo guardado. Si no hay nada (primera vez), usar los datos de prueba.
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(CLAVE);
        setLugares(raw !== null ? JSON.parse(raw) : llocs);
      } catch (e) {
        console.warn('Error cargando lugares', e);
        setLugares(llocs);
      } finally {
        setCargado(true);
      }
    })();
  }, []);

  // Guardar cada vez que cambie la lista (solo despues de haber cargado)
  useEffect(() => {
    if (cargado) {
      AsyncStorage.setItem(CLAVE, JSON.stringify(lugares)).catch(console.warn);
    }
  }, [lugares, cargado]);

  function anadirLugar(nombre, descripcion, categoria = 'Personal', coords = null) {
    setLugares((prev) => [
      { id: Date.now().toString(), nombre: nombre.trim(), descripcion: descripcion.trim(), categoria, coords },
      ...prev,
    ]);
  }

  function eliminarLugar(id) {
    setLugares((prev) => prev.filter((l) => l.id !== id));
  }

  return (
    <PlacesContext.Provider value={{ lugares, cargado, anadirLugar, eliminarLugar }}>
      {children}
    </PlacesContext.Provider>
  );
}

export const usePlaces = () => useContext(PlacesContext);