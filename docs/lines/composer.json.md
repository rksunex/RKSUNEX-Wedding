# composer.json

PHP dependencies aur autoload.

[Sab files](README.md) · [Source code](../../laravel/composer.json)

| Line | Code | Is line ka kaam |
| --- | --- | --- |
| [1](../../laravel/composer.json#L1) | <code>{</code> | Composer manifest ki shuruaat. |
| [2](../../laravel/composer.json#L2) | <code>"name": "rksunex/wedding",</code> | Project package identifier. |
| [3](../../laravel/composer.json#L3) | <code>"require": {</code> | Runtime requirements shuru. |
| [4](../../laravel/composer.json#L4) | <code>"php": "^8.2",</code> | PHP 8.2 se lekar next major se pehle tak. |
| [5](../../laravel/composer.json#L5) | <code>"laravel/framework": "^12.0"</code> | Laravel framework 12.x. |
| [6](../../laravel/composer.json#L6) | <code>},</code> | Requirement group band. |
| [7](../../laravel/composer.json#L7) | <code>"autoload": {</code> | Class loading setup. |
| [8](../../laravel/composer.json#L8) | <code>"psr-4": {</code> | PSR-4 namespace standard. |
| [9](../../laravel/composer.json#L9) | <code>"App\\": "app/"</code> | App namespace ka base folder app hai. |
| [10](../../laravel/composer.json#L10) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [11](../../laravel/composer.json#L11) | <code>},</code> | Autoload block poora. |
| [12](../../laravel/composer.json#L12) | <code>"config": {</code> | Composer behaviour settings. |
| [13](../../laravel/composer.json#L13) | <code>"sort-packages": true</code> | Packages sorted rakhne ki preference. |
| [14](../../laravel/composer.json#L14) | <code>}</code> | Andar ka block yahan poora hota hai. |
| [15](../../laravel/composer.json#L15) | <code>}</code> | Andar ka block yahan poora hota hai. |
