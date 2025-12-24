import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { delay, Observable } from 'rxjs';

export interface CategoryModel{
  id:number;
  title:string;
}

@Injectable({
  providedIn: 'root'
})

export class CategoryService {

  private apiURL = 'http://localhost:5265/category';
  constructor(private http: HttpClient) { }

  createCategory(category: {title: string}): Observable<CategoryModel>{
    return this.http.post<CategoryModel>(this.apiURL , category).pipe(delay(3000));
  }

  // update to backend ham vorodi id va category dasht = id : number , category : {title : string}
  updateCategory(id : number , category : {title : string}) : Observable<CategoryModel>{
    return this.http.put<CategoryModel>(`${this.apiURL}/${id}` , category);
    // /category/{id} to backend = {this.apiURL}/${id} to frontend
  }

  deleteCategory(id : number) : Observable<void>{
    return this.http.delete<void>(`${this.apiURL}/${id}`).pipe(delay(3000));
  }

  //CategoryModel Array = CategoryModel[]
  getAllCategories () : Observable<CategoryModel[]> {
    return this.http.get<CategoryModel[]>(this.apiURL).pipe(delay(3000));
  }
}
