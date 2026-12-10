<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Order extends Model
{
    protected $fillable = ['customer_id', 'status', 'total_cents'];

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    public function isCancelled(): bool
    {
        return $this->status === 'cancelled';
    }
}
