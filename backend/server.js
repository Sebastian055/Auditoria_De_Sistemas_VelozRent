const app = require('./src/app');

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`\n VelozRent API corriendo en http://localhost:${PORT}`);
  console.log(` Health check: http://localhost:${PORT}/api/health`);
  console.log(`\n MODO DESARROLLO - Errores intencionales activos`);
  console.log(`   Para sembrar datos: npm run seed\n`);
});
