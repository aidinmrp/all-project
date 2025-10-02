<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Http\Controllers\ApiController;
use App\Http\Resources\CategoryResource;
use Illuminate\Support\Facades\Validator;

class CategoryController extends ApiController
{
   public function index()
{
    $categories = Category::with('children')
        ->where('parent_id', 0)
        ->paginate(5);

    return $this->successResponse([
        'categories' => CategoryResource::collection($categories),
        'links' => $categories->links(),
        'meta' => $categories->toArray()['meta'],
    ]);
}

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string',
        ]);

        if ($validator->fails()) {
            return $this->errorResponse($validator->messages(), 422);
        }

        DB::beginTransaction();

        $category = Category::create([
            'name' => $request->name,
            'description' => $request->description ?? null,
            'parent_id' => $request->parent_id ?? 0,
            'icon' => $request->icon ?? null,
            'image' => $request->image ?? null,
            'url' => $request->url ?? null,
        ]);

        DB::commit();

        return $this->successResponse(new CategoryResource($category), 201);
    }

    public function show(Category $category)
    {
        return $this->successResponse(new CategoryResource($category->load('children')));
    }

    public function update(Request $request, Category $category)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string',
        ]);

        if ($validator->fails()) {
            return $this->errorResponse($validator->messages(), 422);
        }

        DB::beginTransaction();

        $category->update([
            'name' => $request->name,
            'description' => $request->description ?? null,
            'parent_id' => $request->parent_id ?? 0,
            'icon' => $request->icon ?? null,
            'image' => $request->image ?? null,
            'url' => $request->url ?? null,
        ]);

        DB::commit();

        return $this->successResponse(new CategoryResource($category), 200);
    }

    public function destroy(Category $category)
    {
        DB::beginTransaction();
        $category->delete();
        DB::commit();

        return $this->successResponse(null, 204);
    }

    public function children(Category $category)
    {
        return $this->successResponse(new CategoryResource($category->load('children')));
    }

    public function parent(Category $category)
    {
        return $this->successResponse(new CategoryResource($category->load('parent')));
    }

    public function products(Category $category)
    {
        return $this->successResponse(new CategoryResource($category->load('products')));
    }

   public function list()
{
    $categories = Category::with('children')
        ->where('parent_id', 0)
        ->get();

    return $this->successResponse(CategoryResource::collection($categories));
}

   public function listAdmin()
{
    $categories = Category::with('children')
        ->where('parent_id', 0)
        ->get();

    return $this->successResponse(CategoryResource::collection($categories));
}
}
