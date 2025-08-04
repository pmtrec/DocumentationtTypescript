// 13. Héritage entre interfaces
// Une interface peut hériter d’une autre, comme une extension.

interface Personne
{    
  noms: string;
}

interface Employe extends Personne 
{
  salaire: number;
}
