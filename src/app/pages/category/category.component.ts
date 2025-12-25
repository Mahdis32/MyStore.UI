import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryModel, CategoryService } from '../../service/category/category.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-category',
  standalone : true ,
  imports: [CommonModule, FormsModule],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css'
})
export class CategoryComponent implements OnInit {

  categories : CategoryModel [] = [] ;
 //esmesh    : noesh            = megdar avalie
 isEditMode : boolean = false ;

 form : {id : number | null ; title : string } = {id : null , title : ''}
 // |null yani nullable
 
 constructor(private categoryService : CategoryService, private router: Router) {}

 ngOnInit(): void {
   
this.loadCategories();
  //load product 
 }

 private loadCategories() : void {
  this.categoryService.getAllCategories().subscribe({
    next: (data) => this.categories = data , // agar in khat anjam nashe mire khat baadi
    error: (err) => console.error('Failed to load categories: ' , err)
  });

 }

 private createCategory() : void{
  if (!this.form.title.trim()) return; //agar karbar title vared karde bod edame nemide dige

    this.categoryService.createCategory({title: this.form.title.trim() }).subscribe({
    next: () => this.reloadAfterAction() ,
    error: (err) => console.error('Failed to create new category: ' , err)
  });
 }

  private updateCategory() : void{
  if (this.form.id === null || !this.form.title.trim()) return;

    this.categoryService.updateCategory(this.form.id ,{title: this.form.title.trim() }).subscribe({
    next: () => this.reloadAfterAction() ,
    error: (err) => console.error('Failed to update category: ' , err)
  });
 }

handleSubmit() : void{
  if (this.isEditMode)
    this.updateCategory();
  else
    this.createCategory();
}

handleEdit(category : CategoryModel) : void{
this.form = {id : category.id , title : category.title};
this.isEditMode = true;
}

handleDelete( id : number) : void{
  if (confirm('Are you sure you want to delete this category?')){
this.categoryService.deleteCategory(id).subscribe({
  next : () => this.loadCategories(),
  error: (err) => console.error('Failed to delete category: ' , err) 
})
 }
}

  private reloadAfterAction(): void {
    this.resetForm();
    this.loadCategories();
  }

  resetForm() : void {
    this.form = {id : null , title : ''}
    this.isEditMode = false;

}


}
