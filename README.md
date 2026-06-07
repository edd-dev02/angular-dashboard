# MyDashboard
Esta es una aplicación para comprender los temas modernos de Angular a partir de la versión 17 en adelante

## Comandos utilizados para crear el proyecto:
```
ng new my-dashboard --file-name-style-guide=2016
```

>De esa manera, conservamos los sufijos tradicionales tales como myComponent.component.ts en vez e myComponent.ts

## Instalación de tailwind
```
npm install tailwindcss @tailwindcss/postcss postcss --force
```

Posterior, creamos un archivo llamado **.postcssrc.json** y pegamos lo siguiente:
```
{
  "plugins": {
    "@tailwindcss/postcss": {}
  }
}
```

Para implementar tailwind, lo importamos en el archivo **styles.css**:
```
@import "tailwindcss";
```