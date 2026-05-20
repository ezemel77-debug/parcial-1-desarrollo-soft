// src/routes/index.js
import { Router } from 'express';
// import departamentoRoutes from './src/routes/departamentoRoutes.js'
// import departamentoRoutes from '../routes/departamentoRoutes';
import cancionRoutes from './cancionRoutes'
// import departamentoRoutes from '../routes/departamentoRoutes.js'
// ... aqui importaríamos routers de otros modelos

/*
Indexaremos todos los routers individuales en uno global y declararemos el url estático donde se ubicará cada uno.
*/
const router = Router(); 

app.use('/api/canciones', cancionRoutes)

export default router;