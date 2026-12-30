<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SiteSetting extends Model
{
    protected $fillable = ['group', 'key', 'value'];

    public static function settingsMap(): array
    {
        $defaults = [
            'siteName' => 'Eventure Hub',
            'siteTagline' => 'Shaping Unforgettable Moments',
            'phone' => '+91 9400184465',
            'phoneAlt' => '+91 96339 58465',
            'email1' => 'enquiries@ehub.events',
            'email2' => 'support@ehub.events',
            'email3' => 'info@ehub.events',
            'shortAddress' => 'KEK Tower, Vazuthacaud, Trivandrum',
            'fullAddress' => '3rd Floor, KEK Tower, Near Trivandrum Club, Vazuthacaud, Thiruvananthapuram, Kerala 695014',
            'facebook' => 'https://facebook.com/ehubevents',
            'linkedin' => 'https://linkedin.com/company/eventurehub',
            'twitter' => 'https://x.com/ehubevents',
            'instagram' => 'https://instagram.com/ehubevents',
            'recipient1' => 'enquiries@ehub.events',
            'recipient2' => 'adarsh7013a@gmail.com',
            'recipient3' => 'operations@ehub.events',
            'developedBy' => 'Qubit Codes',
        ];

        $stored = static::where('group', 'general')->pluck('value', 'key')->toArray();

        return array_merge($defaults, $stored);
    }

    public static function visibilityMap(): array
    {
        $defaults = [
            'eventsSection' => true,
            'servicesSection' => true,
            'gallerySection' => true,
            'blogSection' => true,
            'speakersSection' => true,
            'testimonialsSection' => true,
        ];

        $stored = static::where('group', 'visibility')->pluck('value', 'key')->toArray();

        foreach ($stored as $k => $v) {
            $defaults[$k] = filter_var($v, FILTER_VALIDATE_BOOLEAN);
        }

        return $defaults;
    }
}
